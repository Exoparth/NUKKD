import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A person's place in an activity. Cancelling keeps the row with status "cancelled".
const rsvpSchema = mongoose.Schema(
  {
    activityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: ['going', 'cancelled'], default: 'going' },
  },
  { timestamps: true },
);

rsvpSchema.index({ activityId: 1, userId: 1 }, { unique: true });
rsvpSchema.index({ activityId: 1, status: 1 });
rsvpSchema.plugin(toClient);

const Rsvp = mongoose.model('Rsvp', rsvpSchema);

export default Rsvp;
