import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A friend request on Meet. "accepted" means the two are connected; a
// declined request is kept so the sender is not told, and a new one can be sent.
const connectionSchema = mongoose.Schema(
  {
    fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  },
  { timestamps: true },
);

connectionSchema.plugin(toClient);

const Connection = mongoose.model('Connection', connectionSchema);

export default Connection;
