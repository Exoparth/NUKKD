import mongoose from 'mongoose';
import { LISTING_CATEGORIES, LISTING_CONDITIONS, LISTING_STATUSES } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// An item for sale on the Market tab.
const listingSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Add a title'],
      trim: true,
      minlength: [3, 'Use at least 3 characters'],
      maxlength: [80, 'Keep the title under 80 characters'],
    },
    description: {
      type: String,
      required: [true, 'Add a description'],
      trim: true,
      maxlength: [1000, 'Keep the description under 1000 characters'],
    },
    price: { type: Number, required: [true, 'Add a price'], min: [0, 'Price cannot be negative'] },
    category: { type: String, required: [true, 'Choose a category'], enum: LISTING_CATEGORIES },
    subcategory: { type: String, trim: true, default: '' },
    condition: { type: String, required: [true, 'Choose the condition'], enum: LISTING_CONDITIONS },
    images: {
      type: [String],
      default: [],
      validate: [(images) => images.length <= 4, 'Add up to 4 photos'],
    },
    localityId: { type: String, ref: 'Locality', required: true },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: LISTING_STATUSES, default: 'active', index: true },
    negotiable: { type: Boolean, default: false },
  },
  { timestamps: true },
);

listingSchema.index({ status: 1, createdAt: -1 });
listingSchema.plugin(toClient);

const Listing = mongoose.model('Listing', listingSchema);

export default Listing;
