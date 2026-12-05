import express from 'express';
import {
  getConversation,
  getConversations,
  getMessages,
  getUnreadCount,
  markConversationRead,
  sendMessage,
  startConversation,
} from '../controllers/conversationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/', getConversations);
router.post('/', startConversation);
router.get('/unread-count', getUnreadCount);
router.get('/:id', getConversation);
router.get('/:id/messages', getMessages);
router.post('/:id/messages', sendMessage);
router.post('/:id/read', markConversationRead);

export default router;
