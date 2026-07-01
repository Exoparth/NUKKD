import express from 'express';
import { registerUser, loginUser, verifyOtp, resendOtp, googleLogin } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/google-login', googleLogin);

export default router;
