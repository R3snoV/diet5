/**
 * Calculate Nutrition API Route
 * Calculates BMR, TDEE, target calories, and macros
 */
import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { withAuth, AuthRequest } from '@/middleware/auth';
import { calculateNutritionProfile } from '@/lib/nutrition';

async function handler(req: AuthRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    const user = await User.findById(req.user!._id).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const profile = user.profile;

    // Check if profile is complete
    if (!profile.age || !profile.weight || !profile.height || !profile.gender || !profile.activityLevel || !profile.goal) {
      return res.status(400).json({
        error: 'Profile incomplete. Please complete your profile first.',
        missingFields: {
          age: !profile.age,
          weight: !profile.weight,
          height: !profile.height,
          gender: !profile.gender,
          activityLevel: !profile.activityLevel,
          goal: !profile.goal,
        },
      });
    }

    // Calculate nutrition profile
    const nutrition = calculateNutritionProfile(
      profile.weight,
      profile.height,
      profile.age,
      profile.gender,
      profile.activityLevel,
      profile.goal
    );

    res.status(200).json({
      nutrition,
      profile: {
        age: profile.age,
        weight: profile.weight,
        height: profile.height,
        gender: profile.gender,
        activityLevel: profile.activityLevel,
        goal: profile.goal,
      },
    });
  } catch (error: any) {
    console.error('Nutrition calculation error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export default withAuth(handler);

