import express from 'express';
import { getLocalities, setMyLocality } from '../controllers/localityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getLocalities);
router.put('/mine', protect, setMyLocality);

export default router;
