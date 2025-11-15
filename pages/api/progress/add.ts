/**
 * Add Progress Entry API Route
 * Adds a weight progress entry
 */
import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import Progress from '@/models/Progress';
import { withAuth, AuthRequest } from '@/middleware/auth';

async function handler(req: AuthRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    const { weight, date } = req.body;

    // Validation
    if (!weight || weight < 30 || weight > 300) {
      return res.status(400).json({ error: 'Weight must be between 30 and 300 kg' });
    }

    // Create progress entry
    const progress = new Progress({
      userId: req.user!._id,
      weight,
      date: date ? new Date(date) : new Date(),
    });

    await progress.save();

    res.status(201).json({
      message: 'Progress entry added successfully',
      progress: {
        id: progress._id,
        weight: progress.weight,
        date: progress.date,
      },
    });
  } catch (error: any) {
    console.error('Progress add error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export default withAuth(handler);

