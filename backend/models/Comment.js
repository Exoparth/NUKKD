import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A comment on a post, or a reply to one (parentId set).
const commentSchema = mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true, index: true },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment', default: null },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: {
      type: String,
      required: [true, 'Write a comment'],
      trim: true,
      maxlength: [500, 'Keep the comment under 500 characters'],
    },
  },
  { timestamps: true },
);

commentSchema.plugin(toClient);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
