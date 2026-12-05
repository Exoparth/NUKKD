import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

const messageSchema = mongoose.Schema(
  {
    conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: {
      type: String,
      required: [true, 'Write a message'],
      trim: true,
      maxlength: [1000, 'Keep the message under 1000 characters'],
    },
    readAt: { type: Date, default: null },
  },
  { timestamps: true },
);

messageSchema.index({ conversationId: 1, createdAt: 1 });
messageSchema.plugin(toClient);

const Message = mongoose.model('Message', messageSchema);

export default Message;
