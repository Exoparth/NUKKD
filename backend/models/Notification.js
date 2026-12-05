import mongoose from 'mongoose';
import { NOTIFICATION_TYPES } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// An in-app notification. `target` is the app route it opens, e.g.
// { route: 'PostDetails', params: { postId } }.
const notificationSchema = mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: NOTIFICATION_TYPES, required: true },
    title: { type: String, required: true, maxlength: 120 },
    body: { type: String, default: '', maxlength: 300 },
    read: { type: Boolean, default: false },
    target: {
      route: String,
      params: { type: mongoose.Schema.Types.Mixed, default: {} },
    },
  },
  { timestamps: true },
);

notificationSchema.index({ userId: 1, createdAt: -1 });
notificationSchema.plugin(toClient, { hidden: ['userId'] });

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
