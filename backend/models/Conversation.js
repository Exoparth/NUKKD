import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A one-to-one chat. `context` records what it started from (a listing, shop
// or activity) so the chat can show it at the top.
const conversationSchema = mongoose.Schema(
  {
    memberIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    context: {
      type: { type: String, enum: ['listing', 'shop', 'activity', 'profile'] },
      id: String,
      title: String,
    },
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

conversationSchema.index({ memberIds: 1, lastMessageAt: -1 });
conversationSchema.plugin(toClient);

const Conversation = mongoose.model('Conversation', conversationSchema);

export default Conversation;
