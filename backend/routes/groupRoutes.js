import express from 'express';
import {
  createGroup,
  getGroup,
  getGroupMembers,
  getGroups,
  joinGroup,
  leaveGroup,
  setMemberRole,
} from '../controllers/groupController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getGroups);
router.post('/', protect, createGroup);
router.get('/:id', optionalAuth, getGroup);
router.get('/:id/members', optionalAuth, getGroupMembers);
router.patch('/:id/members/:userId', protect, setMemberRole);
router.post('/:id/join', protect, joinGroup);
router.delete('/:id/join', protect, leaveGroup);

export default router;
