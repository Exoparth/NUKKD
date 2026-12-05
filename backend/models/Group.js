import mongoose from 'mongoose';
import { INTERESTS } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// An interest group (Feed > Groups). Its creator is the first admin.
const groupSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Add a group name'],
      trim: true,
      minlength: [3, 'Use at least 3 characters'],
      maxlength: [50, 'Keep the name under 50 characters'],
    },
    description: {
      type: String,
      required: [true, 'Add a description'],
      trim: true,
      maxlength: [300, 'Keep the description under 300 characters'],
    },
    interestId: { type: String, enum: INTERESTS, required: [true, 'Choose an interest'] },
    localityId: { type: String, ref: 'Locality', required: true },
    coverUri: { type: String, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: {
      type: [
        {
          userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
          role: { type: String, enum: ['admin', 'member'], default: 'member' },
          joinedAt: { type: Date, default: Date.now },
          _id: false,
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

groupSchema.index({ 'members.userId': 1 });
// The member list has its own endpoint; lists carry counts.
groupSchema.plugin(toClient, { hidden: ['members'] });

const Group = mongoose.model('Group', groupSchema);

export default Group;
