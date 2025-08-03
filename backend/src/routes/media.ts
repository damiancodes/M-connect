import { Router, Request, Response } from 'express';
import { db } from '../config/database';

const router = Router();

// Get user media
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const media = await db('media')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');

    res.json(media);
  } catch (error) {
    console.error('Get media error:', error);
    res.status(500).json({ message: 'Failed to get media' });
  }
});

// Upload media
router.post('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { file_url, file_type, file_name } = req.body;

    const [mediaId] = await db('media').insert({
      user_id: userId,
      file_url,
      file_type,
      file_name,
      created_at: new Date()
    }).returning('id');

    res.status(201).json({
      message: 'Media uploaded successfully',
      mediaId
    });
  } catch (error) {
    console.error('Upload media error:', error);
    res.status(500).json({ message: 'Failed to upload media' });
  }
});

// Delete media
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;

    await db('media')
      .where('id', id)
      .where('user_id', userId)
      .del();

    res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('Delete media error:', error);
    res.status(500).json({ message: 'Failed to delete media' });
  }
});

export default router; 