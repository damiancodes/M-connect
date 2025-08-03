import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user notifications
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const notifications = await db('notifications')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');

    res.json(notifications);
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ message: 'Failed to get notifications' });
  }
});

// Mark notification as read
router.put('/:id/read', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;

    await db('notifications')
      .where('id', id)
      .where('user_id', userId)
      .update({
        is_read: true,
        updated_at: new Date()
      });

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Mark notification read error:', error);
    res.status(500).json({ message: 'Failed to mark notification as read' });
  }
});

export default router; 