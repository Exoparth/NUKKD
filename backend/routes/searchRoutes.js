import express from 'express';
import { clearRecent, getRecent, search, suggestions } from '../controllers/searchController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, search);
router.get('/suggestions', suggestions);
router.get('/recent', protect, getRecent);
router.delete('/recent', protect, clearRecent);

export default router;
