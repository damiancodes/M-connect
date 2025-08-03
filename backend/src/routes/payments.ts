import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user payments
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const payments = await db('payments')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');

    res.json(payments);
  } catch (error) {
    console.error('Get payments error:', error);
    res.status(500).json({ message: 'Failed to get payments' });
  }
});

// Create payment
router.post('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { amount, payment_method, reference, subscription_id } = req.body;

    const [paymentId] = await db('payments').insert({
      user_id: userId,
      amount,
      payment_method,
      reference,
      subscription_id,
      status: 'pending',
      created_at: new Date()
    }).returning('id');

    res.status(201).json({
      message: 'Payment created successfully',
      paymentId
    });
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(500).json({ message: 'Failed to create payment' });
  }
});

export default router; 