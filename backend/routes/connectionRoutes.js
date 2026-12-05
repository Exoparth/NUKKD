import express from 'express';
import {
  acceptRequest,
  declineRequest,
  discover,
  getConnections,
  removeConnection,
  sendRequest,
} from '../controllers/connectionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/', getConnections);
router.get('/discover', discover);
router.post('/:userId', sendRequest);
router.post('/:userId/accept', acceptRequest);
router.post('/:userId/decline', declineRequest);
router.delete('/:userId', removeConnection);

export default router;
