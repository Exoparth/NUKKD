import express from 'express';
import {
  addUserReview,
  blockUser,
  deleteAccount,
  getBlocked,
  getHidden,
  getUserProfile,
  getUserReviews,
  hideUser,
  unblockUser,
  unhideUser,
} from '../controllers/userController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// /me routes come first so "me" is not read as a user id.
router.get('/me/blocked', protect, getBlocked);
router.get('/me/hidden', protect, getHidden);
router.delete('/me', protect, deleteAccount);
router.get('/:id', optionalAuth, getUserProfile);
router.get('/:id/reviews', optionalAuth, getUserReviews);
router.post('/:id/reviews', protect, addUserReview);
router.post('/:id/block', protect, blockUser);
router.delete('/:id/block', protect, unblockUser);
router.post('/:id/hide', protect, hideUser);
router.delete('/:id/hide', protect, unhideUser);

export default router;
