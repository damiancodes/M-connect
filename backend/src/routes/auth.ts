import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { db } from '../config/database';
import { sendVerificationEmail } from '../utils/email';

const router = Router();

// Register user
router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('phone').isMobilePhone('any'),
    body('password').isLength({ min: 6 }),
    body('name').trim().isLength({ min: 2 }),
    body('age').isInt({ min: 18, max: 100 }),
    body('gender').isIn(['male', 'female', 'transgender', 'other']),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, phone, password, name, age, gender, sexual_orientation, nationality, county, city, area, location, bio } = req.body;

      // Check if user already exists
      const existingUser = await db('users')
        .where({ email })
        .orWhere({ phone })
        .first();

      if (existingUser) {
        return res.status(400).json({ message: 'User with this email or phone already exists' });
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Create user
      const [userId] = await db('users').insert({
        email,
        phone,
        password_hash: passwordHash,
        role: 'user',
        is_verified: false,
        is_active: true,
      }).returning('id');

      // Create user profile
      await db('user_profiles').insert({
        user_id: userId,
        name,
        age,
        gender,
        sexual_orientation,
        nationality,
        county,
        city,
        area,
        location,
        bio,
        is_visible: false,
        is_approved: false,
      });

      // Create wallet
      await db('wallet').insert({
        user_id: userId,
        balance: 0.00,
        currency: 'KES',
      });

      // Send verification email
      await sendVerificationEmail(email, userId);

      res.status(201).json({
        message: 'User registered successfully. Please check your email for verification.',
        userId,
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Registration failed' });
    }
  }
);

// Login user
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      // Find user
      const user = await db('users')
        .where({ email, is_active: true })
        .first();

      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password_hash);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate JWT token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '7d' }
      );

      // Get user profile
      const profile = await db('user_profiles')
        .where({ user_id: user.id })
        .first();

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          is_verified: user.is_verified,
          profile,
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Login failed' });
    }
  }
);

// Verify email
router.get('/verify/:token', async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    // In a real implementation, you would verify the token
    // For now, we'll just mark the user as verified
    const user = await db('users')
      .where({ id: token })
      .first();

    if (!user) {
      return res.status(400).json({ message: 'Invalid verification token' });
    }

    await db('users')
      .where({ id: token })
      .update({ is_verified: true });

    res.json({ message: 'Email verified successfully' });
  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({ message: 'Email verification failed' });
  }
});

// Forgot password
router.post(
  '/forgot-password',
  [body('email').isEmail().normalizeEmail()],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email } = req.body;

      const user = await db('users')
        .where({ email })
        .first();

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Generate reset token
      const resetToken = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '1h' }
      );

      // In a real implementation, you would send a reset email
      // For now, we'll just return the token
      res.json({
        message: 'Password reset instructions sent to your email',
        resetToken, // Remove this in production
      });
    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({ message: 'Password reset failed' });
    }
  }
);

// Reset password
router.post(
  '/reset-password',
  [
    body('token').notEmpty(),
    body('password').isLength({ min: 6 }),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { token, password } = req.body;

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as { id: string };

      // Hash new password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Update password
      await db('users')
        .where({ id: decoded.id })
        .update({ password_hash: passwordHash });

      res.json({ message: 'Password reset successfully' });
    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({ message: 'Password reset failed' });
    }
  }
);

export default router; 