import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A star rating for a shop or a neighbour. One per author and target.
const reviewSchema = mongoose.Schema(
  {
    targetType: { type: String, enum: ['shop', 'user'], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: {
      type: Number,
      required: [true, 'Choose a rating'],
      min: [1, 'Choose 1 to 5 stars'],
      max: [5, 'Choose 1 to 5 stars'],
      validate: [Number.isInteger, 'Choose 1 to 5 stars'],
    },
    text: { type: String, trim: true, maxlength: [500, 'Keep the review under 500 characters'], default: '' },
  },
  { timestamps: true },
);

reviewSchema.index({ targetType: 1, targetId: 1, createdAt: -1 });
reviewSchema.index({ targetType: 1, targetId: 1, authorId: 1 }, { unique: true });
reviewSchema.plugin(toClient);

const Review = mongoose.model('Review', reviewSchema);

export default Review;
