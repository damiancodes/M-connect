import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get all public profiles
router.get('/', async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 20, gender, county, city } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let query = db('user_profiles')
      .join('users', 'user_profiles.user_id', 'users.id')
      .select(
        'user_profiles.*',
        'users.email',
        'users.phone',
        'users.is_verified'
      )
      .where('user_profiles.is_visible', true)
      .where('user_profiles.is_approved', true)
      .where('users.is_active', true);

    if (gender) {
      query = query.where('user_profiles.gender', gender);
    }

    if (county) {
      query = query.where('user_profiles.county', county);
    }

    if (city) {
      query = query.where('user_profiles.city', city);
    }

    const profiles = await query
      .orderBy('user_profiles.created_at', 'desc')
      .limit(Number(limit))
      .offset(offset);

    const total = await db('user_profiles')
      .where('is_visible', true)
      .where('is_approved', true)
      .count('* as count')
      .first();

    const totalCount = total ? Number(total['count']) : 0;

    res.json({
      profiles,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: totalCount,
        pages: Math.ceil(totalCount / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get profiles error:', error);
    res.status(500).json({ message: 'Failed to get profiles' });
  }
});

// Get profile by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const profile = await db('user_profiles')
      .join('users', 'user_profiles.user_id', 'users.id')
      .select(
        'user_profiles.*',
        'users.email',
        'users.phone',
        'users.is_verified'
      )
      .where('user_profiles.id', id)
      .where('user_profiles.is_visible', true)
      .where('user_profiles.is_approved', true)
      .where('users.is_active', true)
      .first();

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Failed to get profile' });
  }
});

export default router; 