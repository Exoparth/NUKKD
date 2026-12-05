import mongoose from 'mongoose';
import { toClient } from './plugins/toClient.js';

// A neighbourhood the app serves. The id is a readable slug ("loc_andheri_w")
// so the app and the server agree on it.
const localitySchema = mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  live: { type: Boolean, default: false },
  imageUri: { type: String, default: null },
});

localitySchema.plugin(toClient);

const Locality = mongoose.model('Locality', localitySchema);

export default Locality;
