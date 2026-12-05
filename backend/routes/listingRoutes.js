import express from 'express';
import {
  createListing,
  deleteListing,
  getListing,
  getListings,
  getMyListings,
  setListingStatus,
  updateListing,
} from '../controllers/listingController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getListings);
router.post('/', protect, createListing);
router.get('/mine', protect, getMyListings);
router.get('/:id', optionalAuth, getListing);
router.put('/:id', protect, updateListing);
router.patch('/:id/status', protect, setListingStatus);
router.delete('/:id', protect, deleteListing);

export default router;
