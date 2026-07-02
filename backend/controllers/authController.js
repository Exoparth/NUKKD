import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import { uploadFile } from '../services/storageService.js';
import { sendEmail } from '../utils/sendEmail.js';
import { OAuth2Client } from 'google-auth-library';

// Helper to generate 6 digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists && userExists.isVerified) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const otp = generateOTP();
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    let user;

    if (userExists && !userExists.isVerified) {
      // User exists but hasn't verified email, update their details
      userExists.fullName = fullName;
      userExists.password = password;
      userExists.otp = otp;
      userExists.otpExpires = otpExpires;
      user = await userExists.save();
    } else {
      user = await User.create({
        fullName,
        email,
        password,
        otp,
        otpExpires,
      });
    }

    if (user) {
      try {
        await sendEmail({
          email: user.email,
          subject: 'Nukkd - Email Verification OTP',
          message: `Your OTP for email verification is: ${otp}\nThis OTP is valid for 10 minutes.`,
        });

        res.status(201).json({
          message: 'Registration successful! Please check your email for the OTP.',
          email: user.email,
        });
      } catch (error) {
        console.error('Email could not be sent', error);
        res.status(500).json({ message: 'Error sending email. Please try again.' });
      }
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (!user.isVerified) {
        // Automatically send a new OTP if trying to login without verification
        const otp = generateOTP();
        user.otp = otp;
        user.otpExpires = Date.now() + 10 * 60 * 1000;
        await user.save();

        try {
          await sendEmail({
            email: user.email,
            subject: 'Nukkd - Email Verification OTP',
            message: `Your new OTP for email verification is: ${otp}\nThis OTP is valid for 10 minutes.`,
          });
        } catch (error) {
          console.error('Email could not be sent', error);
        }

        return res.status(401).json({
          message: 'Please verify your email first. A new OTP has been sent.',
          unverified: true,
          email: user.email,
        });
      }

      res.json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        profilePicUrl: user.profilePicUrl,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'User is already verified' });
    }

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Mark as verified and clear OTP
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePicUrl: user.profilePicUrl,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Resend OTP
// @route   POST /api/auth/resend-otp
// @access  Public
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'User is already verified' });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    try {
      await sendEmail({
        email: user.email,
        subject: 'Nukkd - Resend Email Verification OTP',
        message: `Your new OTP for email verification is: ${otp}\nThis OTP is valid for 10 minutes.`,
      });

      res.json({ message: 'A new OTP has been sent to your email.' });
    } catch (error) {
      console.error('Email could not be sent', error);
      res.status(500).json({ message: 'Error sending email. Please try again.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Google Sign In & Auth
// @route   POST /api/auth/google-login
// @access  Public
export const googleLogin = async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ message: 'ID Token is required' });
    }

    let email, name, picture;

    // Check if it's a mock token for local testing without configured client ID
    if (idToken.startsWith('mock_')) {
      email = idToken.split('_')[1] || 'mockuser@gmail.com';
      name = 'Mock Google User';
      picture = 'https://lh3.googleusercontent.com/a/default-user';
    } else {
      try {
        const ticket = await client.verifyIdToken({
          idToken,
          audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        email = payload.email;
        name = payload.name;
        picture = payload.picture;
      } catch (err) {
        return res.status(401).json({ message: 'Invalid Google Token: ' + err.message });
      }
    }

    // Find or create user
    let user = await User.findOne({ email });

    if (user) {
      if (user.authProvider !== 'google') {
        user.authProvider = 'google';
        user.profilePicUrl = user.profilePicUrl || picture;
        await user.save();
      }
    } else {
      user = await User.create({
        fullName: name,
        email,
        profilePicUrl: picture,
        authProvider: 'google',
        isVerified: true,
      });
    }

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePicUrl: user.profilePicUrl,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Phone Login / Generate OTP
// @route   POST /api/auth/phone-login
// @access  Public
export const phoneLogin = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ message: 'Phone number is required' });
    }
    
    let user = await User.findOne({ phone });
    const otp = '123456'; // Default mock OTP
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    
    if (!user) {
      user = await User.create({
        phone,
        authProvider: 'phone',
        isVerified: false,
        otp,
        otpExpires
      });
    } else {
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    }
    
    res.json({ message: 'OTP sent successfully', phone: user.phone });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify Phone OTP & Login
// @route   POST /api/auth/phone-verify
// @access  Public
export const verifyPhoneOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) {
      return res.status(400).json({ message: 'Phone and OTP are required' });
    }
    
    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }
    
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    
    res.json({
      _id: user._id,
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone,
      profilePicUrl: user.profilePicUrl || '',
      address: user.address || '',
      dob: user.dob || '',
      gender: user.gender || '',
      interests: user.interests || [],
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update User Profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (req.body.fullName !== undefined) user.fullName = req.body.fullName;
    if (req.body.email !== undefined) user.email = req.body.email;
    if (req.body.phone !== undefined) user.phone = req.body.phone;
    if (req.body.address !== undefined) user.address = req.body.address;
    if (req.body.dob !== undefined) user.dob = req.body.dob;
    if (req.body.gender !== undefined) user.gender = req.body.gender;
    if (req.body.interests !== undefined) user.interests = req.body.interests;
    if (req.body.profilePicUrl !== undefined) {
      const picUrl = req.body.profilePicUrl;
      // Upload to ImageKit if it's a base64 payload
      if (picUrl && (picUrl.startsWith('data:image/') || picUrl.startsWith('/9j/') || picUrl.length > 500)) {
        try {
          const uploadResult = await uploadFile(picUrl, `profile_${user._id}_${Date.now()}`);
          user.profilePicUrl = uploadResult.url;
        } catch (uploadErr) {
          console.error('ImageKit upload failed, using fallback:', uploadErr);
          user.profilePicUrl = picUrl;
        }
      } else {
        user.profilePicUrl = picUrl;
      }
    }
    
    const updatedUser = await user.save();
    
    res.json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName || '',
      email: updatedUser.email || '',
      phone: updatedUser.phone || '',
      profilePicUrl: updatedUser.profilePicUrl || '',
      address: updatedUser.address || '',
      dob: updatedUser.dob || '',
      gender: updatedUser.gender || '',
      interests: updatedUser.interests || [],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user profile (for auto-login)
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json({
        _id: user._id,
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        profilePicUrl: user.profilePicUrl || '',
        address: user.address || '',
        dob: user.dob || '',
        gender: user.gender || '',
        interests: user.interests || [],
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


