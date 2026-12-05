// Adds or updates the pilot localities (config/catalog.js). Safe to run more
// than once: existing localities are updated, nothing else is touched.
//   npm run seed
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { LOCALITIES } from '../config/catalog.js';
import { ensureUsableDns } from '../config/db.js';
import Locality from '../models/Locality.js';

dotenv.config();
ensureUsableDns();

await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nukkd');
for (const locality of LOCALITIES) {
  await Locality.updateOne({ _id: locality._id }, { $set: locality }, { upsert: true });
}
console.log(`Seeded ${LOCALITIES.length} localities`);
await mongoose.disconnect();
