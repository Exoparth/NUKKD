import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// An item in a shop's catalogue. Nukkd shows it; it does not sell it.
const shopProductSchema = mongoose.Schema(
  {
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true, index: true },
    name: {
      type: String,
      required: [true, 'Add the item name'],
      trim: true,
      maxlength: [60, 'Keep the name under 60 characters'],
    },
    description: { type: String, trim: true, maxlength: 300, default: '' },
    price: { type: Number, required: [true, 'Add a price'], min: [0, 'Price cannot be negative'] },
    unit: { type: String, trim: true, maxlength: 20, default: 'each' },
    inStock: { type: Boolean, default: true },
    imageUri: { type: String, default: null },
  },
  { timestamps: true },
);

shopProductSchema.plugin(toClient);

const ShopProduct = mongoose.model('ShopProduct', shopProductSchema);

export default ShopProduct;
