import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user messages
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const messages = await db('messages')
      .where('sender_id', userId)
      .orWhere('receiver_id', userId)
      .orderBy('created_at', 'desc');

    res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Failed to get messages' });
  }
});

// Send message
router.post('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { receiver_id, content } = req.body;

    const [messageId] = await db('messages').insert({
      sender_id: userId,
      receiver_id,
      content,
      created_at: new Date()
    }).returning('id');

    res.status(201).json({
      message: 'Message sent successfully',
      messageId
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

export default router; 