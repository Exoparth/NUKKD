import express from 'express';
import {
  cancelActivity,
  cancelRsvp,
  createActivity,
  getActivities,
  getActivity,
  getMyActivities,
  getParticipants,
  rsvp,
  updateActivity,
} from '../controllers/activityController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getActivities);
router.post('/', protect, createActivity);
router.get('/mine', protect, getMyActivities);
router.get('/:id', optionalAuth, getActivity);
router.put('/:id', protect, updateActivity);
router.post('/:id/cancel', protect, cancelActivity);
router.get('/:id/participants', optionalAuth, getParticipants);
router.post('/:id/rsvp', protect, rsvp);
router.delete('/:id/rsvp', protect, cancelRsvp);

export default router;
