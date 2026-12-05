import express from 'express';
import {
  addShopProduct,
  addShopReview,
  createShop,
  deleteShopProduct,
  getMyShop,
  getShop,
  getShopProduct,
  getShopProducts,
  getShopReviews,
  getShops,
  updateShop,
  updateShopProduct,
} from '../controllers/shopController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getShops);
router.post('/', protect, createShop);
router.get('/mine', protect, getMyShop);
router.get('/products/:productId', optionalAuth, getShopProduct);
router.patch('/products/:productId', protect, updateShopProduct);
router.delete('/products/:productId', protect, deleteShopProduct);
router.get('/:id', optionalAuth, getShop);
router.put('/:id', protect, updateShop);
router.get('/:id/products', optionalAuth, getShopProducts);
router.post('/:id/products', protect, addShopProduct);
router.get('/:id/reviews', optionalAuth, getShopReviews);
router.post('/:id/reviews', protect, addShopReview);

export default router;
