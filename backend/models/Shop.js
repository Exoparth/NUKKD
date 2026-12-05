import mongoose from 'mongoose';
import { SHOP_CATEGORIES, SHOP_VERIFICATION } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// A local store on the Shops tab. One shop per owner.
const shopSchema = mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: {
      type: String,
      required: [true, 'Add the shop name'],
      trim: true,
      maxlength: [60, 'Keep the name under 60 characters'],
    },
    coverUri: { type: String, default: null },
    description: {
      type: String,
      required: [true, 'Add a short description'],
      trim: true,
      maxlength: [500, 'Keep the description under 500 characters'],
    },
    category: { type: String, required: [true, 'Choose a category'], enum: SHOP_CATEGORIES },
    // Public business address supplied by the owner.
    address: { type: String, required: [true, 'Add the shop address'], trim: true, maxlength: 200 },
    localityId: { type: String, ref: 'Locality', required: true },
    // Free text shown on the shop page, e.g. "Mon-Sat 9 am - 9 pm".
    hours: {
      type: [{ label: String, value: String, _id: false }],
      default: [],
    },
    // Structured hours used for "Open now". Empty openDays means unknown, so
    // the shop never claims to be open.
    openDays: { type: [Number], default: [] },
    opensAt: { type: Number, min: 0, max: 1440, default: 0 },
    closesAt: { type: Number, min: 0, max: 1440, default: 0 },
    contactPreferences: {
      inAppMessages: { type: Boolean, default: true },
      showPhone: { type: Boolean, default: false },
    },
    verification: { type: String, enum: SHOP_VERIFICATION, default: 'pending' },
  },
  { timestamps: true },
);

shopSchema.plugin(toClient);

const Shop = mongoose.model('Shop', shopSchema);

export default Shop;
