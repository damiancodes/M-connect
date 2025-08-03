import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get all users (admin only)
router.get('/users', async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    const users = await db('users')
      .select('id', 'email', 'phone', 'role', 'is_verified', 'is_active', 'created_at')
      .orderBy('created_at', 'desc')
      .limit(Number(limit))
      .offset(offset);

    const total = await db('users')
      .count('* as count')
      .first();

    const totalCount = total ? Number(total['count']) : 0;

    res.json({
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: totalCount,
        pages: Math.ceil(totalCount / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Failed to get users' });
  }
});

// Get all profiles pending approval
router.get('/profiles/pending', async (req: Request, res: Response) => {
  try {
    const profiles = await db('user_profiles')
      .join('users', 'user_profiles.user_id', 'users.id')
      .select(
        'user_profiles.*',
        'users.email',
        'users.phone'
      )
      .where('user_profiles.is_approved', false)
      .orderBy('user_profiles.created_at', 'desc');

    res.json(profiles);
  } catch (error) {
    console.error('Get pending profiles error:', error);
    res.status(500).json({ message: 'Failed to get pending profiles' });
  }
});

// Approve profile
router.put('/profiles/:id/approve', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await db('user_profiles')
      .where('id', id)
      .update({
        is_approved: true,
        updated_at: new Date()
      });

    res.json({ message: 'Profile approved successfully' });
  } catch (error) {
    console.error('Approve profile error:', error);
    res.status(500).json({ message: 'Failed to approve profile' });
  }
});

export default router; 