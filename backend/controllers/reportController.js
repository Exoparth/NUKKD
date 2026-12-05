import Report from '../models/Report.js';

// @desc    Report a listing, shop, post, comment, activity, person or chat
// @route   POST /api/reports  { targetType, targetId, reason, details? }
// @access  Private
export const createReport = async (req, res) => {
  const report = await Report.create({
    reporterId: req.user._id,
    targetType: req.body.targetType,
    targetId: req.body.targetId,
    reason: req.body.reason,
    details: req.body.details || '',
  });
  res.status(201).json({ id: String(report._id), message: 'Thanks. Our team will review this report.' });
};
