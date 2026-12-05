import mongoose from 'mongoose';
import { SAVED_KINDS } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// A bookmark: a listing, shop, post, activity or profile the user saved.
const savedItemSchema = mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    kind: { type: String, enum: SAVED_KINDS, required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
  },
  { timestamps: true },
);

savedItemSchema.index({ userId: 1, kind: 1, targetId: 1 }, { unique: true });
savedItemSchema.index({ kind: 1, targetId: 1 });
savedItemSchema.plugin(toClient);

const SavedItem = mongoose.model('SavedItem', savedItemSchema);

export default SavedItem;
