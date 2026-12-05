import mongoose from 'mongoose';
import { REPORT_REASONS, REPORT_TARGET_TYPES } from '../config/catalog.js';
import { toClient } from './plugins/toClient.js';

// A report sent from any "Report" menu. Reviewed by moderators.
const reportSchema = mongoose.Schema(
  {
    reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: { type: String, enum: REPORT_TARGET_TYPES, required: true },
    targetId: { type: String, required: true },
    reason: { type: String, enum: REPORT_REASONS, required: [true, 'Choose a reason'] },
    details: { type: String, trim: true, maxlength: [500, 'Keep the details under 500 characters'], default: '' },
    status: { type: String, enum: ['open', 'reviewed', 'actioned', 'dismissed'], default: 'open' },
  },
  { timestamps: true },
);

reportSchema.index({ status: 1, createdAt: -1 });
reportSchema.plugin(toClient);

const Report = mongoose.model('Report', reportSchema);

export default Report;
