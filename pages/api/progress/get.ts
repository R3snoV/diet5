/**
 * Get Progress Entries API Route
 * Retrieves all progress entries for the user
 */
import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import Progress from '@/models/Progress';
import { withAuth, AuthRequest } from '@/middleware/auth';

async function handler(req: AuthRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    // Get all progress entries for user, sorted by date
    const progressEntries = await Progress.find({ userId: req.user!._id })
      .sort({ date: -1 })
      .limit(100); // Limit to last 100 entries

    res.status(200).json({
      progress: progressEntries.map((entry) => ({
        id: entry._id,
        weight: entry.weight,
        date: entry.date,
      })),
    });
  } catch (error: any) {
    console.error('Progress get error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export default withAuth(handler);

