import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import User from '../models/User.js';
import { notify } from '../services/notificationService.js';
import { attachUsers, displayName, excludedUserIds, isBlockedBetween } from '../services/userService.js';
import { badRequest, forbidden, notFound } from '../utils/httpError.js';
import { paged, pagination } from '../utils/query.js';

const otherMember = (conversation, meId) => conversation.memberIds.find((id) => String(id) !== String(meId));

const myConversation = async (req) => {
  const conversation = await Conversation.findOne({ _id: req.params.id, memberIds: req.user._id });
  if (!conversation) {
    throw notFound('Conversation');
  }
  return conversation;
};

const unreadFilter = (conversationIds, meId) => ({
  conversationId: { $in: conversationIds },
  senderId: { $ne: meId },
  readAt: null,
});

// @desc    Inbox: newest activity first, with the other person, last message and unread count
// @route   GET /api/conversations
// @access  Private
export const getConversations = async (req, res) => {
  const me = req.user._id;
  const excluded = await excludedUserIds(req.user);
  const conversations = (await Conversation.find({ memberIds: me }).sort({ lastMessageAt: -1 })).filter(
    (c) => !excluded.includes(String(otherMember(c, me))),
  );
  const ids = conversations.map((c) => c._id);
  const [lastMessages, unread] = await Promise.all([
    Message.aggregate([
      { $match: { conversationId: { $in: ids } } },
      { $sort: { createdAt: -1 } },
      { $group: { _id: '$conversationId', message: { $first: '$$ROOT' } } },
    ]),
    Message.aggregate([{ $match: unreadFilter(ids, me) }, { $group: { _id: '$conversationId', count: { $sum: 1 } } }]),
  ]);
  const lastById = new Map(lastMessages.map((m) => [String(m._id), Message.hydrate(m.message).toJSON()]));
  const unreadById = new Map(unread.map((u) => [String(u._id), u.count]));
  const items = conversations.map((c) => ({
    ...c.toJSON(),
    otherUserId: String(otherMember(c, me)),
    lastMessage: lastById.get(String(c._id)) || null,
    unread: unreadById.get(String(c._id)) || 0,
    lastActivityAt: c.lastMessageAt.getTime(),
  }));
  res.json({
    items: await attachUsers(items, 'otherUserId', 'otherUser'),
    unreadTotal: items.reduce((sum, c) => sum + c.unread, 0),
  });
};

// @desc    Unread message count for the header badge
// @route   GET /api/conversations/unread-count
// @access  Private
export const getUnreadCount = async (req, res) => {
  const excluded = await excludedUserIds(req.user);
  const conversations = await Conversation.find({ memberIds: req.user._id }).select('memberIds').lean();
  const ids = conversations.filter((c) => !excluded.includes(String(otherMember(c, req.user._id)))).map((c) => c._id);
  res.json({ unreadTotal: await Message.countDocuments(unreadFilter(ids, req.user._id)) });
};

// @desc    Start a chat (Message seller / shop / host). Reuses the existing chat
//          with that person and updates what it is about.
// @route   POST /api/conversations  { userId, context?: { type, id, title } }
// @access  Private
export const startConversation = async (req, res) => {
  const { userId, context } = req.body;
  if (!userId || String(userId) === String(req.user._id)) {
    throw badRequest('Choose someone to message');
  }
  const other = await User.findById(userId).select('_id');
  if (!other || (await isBlockedBetween(req.user, other._id))) {
    throw notFound('Person');
  }
  const cleanContext = context?.type ? { type: context.type, id: String(context.id || ''), title: String(context.title || '') } : undefined;
  let conversation = await Conversation.findOne({ memberIds: { $all: [req.user._id, other._id], $size: 2 } });
  if (conversation) {
    if (cleanContext) {
      conversation.context = cleanContext;
      await conversation.save();
    }
  } else {
    conversation = await Conversation.create({ memberIds: [req.user._id, other._id], context: cleanContext });
  }
  const [item] = await attachUsers([{ ...conversation.toJSON(), otherUserId: String(other._id) }], 'otherUserId', 'otherUser');
  res.status(201).json(item);
};

// @desc    One conversation with the other person
// @route   GET /api/conversations/:id
// @access  Private (member)
export const getConversation = async (req, res) => {
  const conversation = await myConversation(req);
  const otherId = otherMember(conversation, req.user._id);
  const [item] = await attachUsers([{ ...conversation.toJSON(), otherUserId: String(otherId) }], 'otherUserId', 'otherUser');
  res.json({ ...item, isBlocked: await isBlockedBetween(req.user, otherId) });
};

// @desc    Messages, oldest first. Page backwards with ?before=<epoch ms>.
// @route   GET /api/conversations/:id/messages?before&limit
// @access  Private (member)
export const getMessages = async (req, res) => {
  const conversation = await myConversation(req);
  const page = pagination({ ...req.query, page: 1, limit: req.query.limit || 50 });
  const filter = { conversationId: conversation._id };
  if (req.query.before) filter.createdAt = { $lt: new Date(Number(req.query.before)) };
  const [newestFirst, total] = await Promise.all([
    Message.find(filter).sort({ createdAt: -1 }).limit(page.limit),
    Message.countDocuments(filter),
  ]);
  res.json(paged(newestFirst.reverse().map((m) => m.toJSON()), total, page));
};

// @desc    Send a message
// @route   POST /api/conversations/:id/messages  { text }
// @access  Private (member)
export const sendMessage = async (req, res) => {
  const conversation = await myConversation(req);
  const otherId = otherMember(conversation, req.user._id);
  if (await isBlockedBetween(req.user, otherId)) {
    throw forbidden('You cannot message this person.');
  }
  const message = await Message.create({ conversationId: conversation._id, senderId: req.user._id, text: req.body.text });
  conversation.lastMessageAt = message.createdAt;
  await conversation.save();
  await notify(
    otherId,
    {
      type: 'message',
      title: `New message from ${displayName(req.user)}`,
      body: message.text.slice(0, 120),
      target: { route: 'Conversation', params: { conversationId: String(conversation._id) } },
    },
    req.user._id,
  );
  res.status(201).json(message.toJSON());
};

// @desc    Mark the other person's messages as read
// @route   POST /api/conversations/:id/read
// @access  Private (member)
export const markConversationRead = async (req, res) => {
  const conversation = await myConversation(req);
  const result = await Message.updateMany(unreadFilter([conversation._id], req.user._id), { readAt: new Date() });
  res.json({ id: String(conversation._id), marked: result.modifiedCount });
};
