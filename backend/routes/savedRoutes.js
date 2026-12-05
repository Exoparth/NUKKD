import express from 'express';
import { getSaved, getSavedCounts, saveItem, unsaveItem } from '../controllers/savedController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/', getSaved);
router.get('/counts', getSavedCounts);
router.post('/', saveItem);
router.delete('/:kind/:targetId', unsaveItem);

export default router;
