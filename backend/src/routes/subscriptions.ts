import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user subscriptions
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const subscriptions = await db('subscriptions')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');

    res.json(subscriptions);
  } catch (error) {
    console.error('Get subscriptions error:', error);
    res.status(500).json({ message: 'Failed to get subscriptions' });
  }
});

// Create subscription
router.post('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { plan_type, duration, amount } = req.body;

    const [subscriptionId] = await db('subscriptions').insert({
      user_id: userId,
      plan_type,
      duration,
      amount,
      status: 'pending',
      created_at: new Date()
    }).returning('id');

    res.status(201).json({
      message: 'Subscription created successfully',
      subscriptionId
    });
  } catch (error) {
    console.error('Create subscription error:', error);
    res.status(500).json({ message: 'Failed to create subscription' });
  }
});

export default router; 