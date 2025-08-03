import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user profile
router.get('/profile', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    const user = await db('users')
      .select('id', 'email', 'phone', 'role', 'is_verified', 'is_active', 'created_at')
      .where('id', userId)
      .first();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const profile = await db('user_profiles')
      .where('user_id', userId)
      .first();

    res.json({
      user,
      profile
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Failed to get profile' });
  }
});

// Update user profile
router.put('/profile', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { name, age, gender, sexual_orientation, nationality, county, city, area, location, bio } = req.body;

    await db('user_profiles')
      .where('user_id', userId)
      .update({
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
        updated_at: new Date()
      });

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

export default router; 