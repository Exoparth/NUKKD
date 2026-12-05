import { SAVED_KINDS } from '../config/catalog.js';
import Activity from '../models/Activity.js';
import Listing from '../models/Listing.js';
import Post from '../models/Post.js';
import SavedItem from '../models/SavedItem.js';
import Shop from '../models/Shop.js';
import User from '../models/User.js';
import { attachUsers, excludedUserIds } from '../services/userService.js';
import { badRequest, notFound } from '../utils/httpError.js';
import { presentActivities } from './activityController.js';
import { presentPeople } from './connectionController.js';
import { presentPosts } from './postController.js';
import { presentShops } from './shopController.js';

// How to load and present each kind of saved thing, and who owns it.
const KINDS = {
  listing: {
    load: (ids) => Listing.find({ _id: { $in: ids }, status: { $ne: 'draft' } }),
    owner: 'sellerId',
    present: (docs) => attachUsers(docs.map((d) => d.toJSON()), 'sellerId', 'seller'),
  },
  shop: { load: (ids) => Shop.find({ _id: { $in: ids } }), owner: 'ownerId', present: presentShops },
  post: {
    load: (ids) => Post.find({ _id: { $in: ids }, moderationStatus: { $ne: 'removed' } }),
    owner: 'authorId',
    present: presentPosts,
  },
  activity: { load: (ids) => Activity.find({ _id: { $in: ids } }), owner: 'organiserId', present: presentActivities },
  profile: {
    load: (ids) => User.find({ _id: { $in: ids }, isVerified: true }).select('-password -otp -otpExpires'),
    owner: '_id',
    present: presentPeople,
  },
};

const checkKind = (kind) => {
  if (!SAVED_KINDS.includes(kind)) {
    throw badRequest(`kind must be one of ${SAVED_KINDS.join(', ')}`);
  }
};

// @desc    Saved items of one kind, most recently saved first. Deleted items
//          and anything from people you blocked are left out.
// @route   GET /api/saved?kind=listing
// @access  Private
export const getSaved = async (req, res) => {
  const kind = req.query.kind || 'listing';
  checkKind(kind);
  const saved = await SavedItem.find({ userId: req.user._id, kind }).sort({ createdAt: -1 }).lean();
  const config = KINDS[kind];
  const excluded = await excludedUserIds(req.user);
  const docs = (await config.load(saved.map((s) => s.targetId))).filter((d) => !excluded.includes(String(d[config.owner])));
  const byId = new Map(docs.map((d) => [String(d._id), d]));
  const ordered = saved.map((s) => byId.get(String(s.targetId))).filter(Boolean);
  res.json({ kind, items: await config.present(ordered, req.user) });
};

// @desc    How many of each kind you saved (the Saved tab counts)
// @route   GET /api/saved/counts
// @access  Private
export const getSavedCounts = async (req, res) => {
  const rows = await SavedItem.aggregate([{ $match: { userId: req.user._id } }, { $group: { _id: '$kind', count: { $sum: 1 } } }]);
  const counts = Object.fromEntries(SAVED_KINDS.map((k) => [k, 0]));
  rows.forEach((r) => {
    counts[r._id] = r.count;
  });
  res.json(counts);
};

// @desc    Save something
// @route   POST /api/saved  { kind, targetId }
// @access  Private
export const saveItem = async (req, res) => {
  const { kind, targetId } = req.body;
  checkKind(kind);
  const [target] = await KINDS[kind].load([targetId]);
  if (!target) {
    throw notFound('Item');
  }
  await SavedItem.updateOne(
    { userId: req.user._id, kind, targetId: target._id },
    { $setOnInsert: { userId: req.user._id, kind, targetId: target._id } },
    { upsert: true },
  );
  res.status(201).json({ kind, targetId: String(targetId), saved: true });
};

// @desc    Unsave something
// @route   DELETE /api/saved/:kind/:targetId
// @access  Private
export const unsaveItem = async (req, res) => {
  checkKind(req.params.kind);
  await SavedItem.deleteOne({ userId: req.user._id, kind: req.params.kind, targetId: req.params.targetId });
  res.json({ kind: req.params.kind, targetId: req.params.targetId, saved: false });
};
