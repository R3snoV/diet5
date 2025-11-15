/**
 * Update Profile API Route
 * Updates user profile information
 */
import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { withAuth, AuthRequest } from '@/middleware/auth';

async function handler(req: AuthRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    const { age, weight, height, gender, activityLevel, goal } = req.body;

    // Validation
    if (age && (age < 13 || age > 120)) {
      return res.status(400).json({ error: 'Age must be between 13 and 120' });
    }
    if (weight && (weight < 30 || weight > 300)) {
      return res.status(400).json({ error: 'Weight must be between 30 and 300 kg' });
    }
    if (height && (height < 100 || height > 250)) {
      return res.status(400).json({ error: 'Height must be between 100 and 250 cm' });
    }
    if (gender && !['male', 'female'].includes(gender)) {
      return res.status(400).json({ error: 'Invalid gender' });
    }
    if (activityLevel && !['sedentary', 'light', 'moderate', 'active', 'very_active'].includes(activityLevel)) {
      return res.status(400).json({ error: 'Invalid activity level' });
    }
    if (goal && !['gain', 'lose', 'maintain'].includes(goal)) {
      return res.status(400).json({ error: 'Invalid goal' });
    }

    // Update user profile
    const updateData: any = {};
    if (age !== undefined) updateData['profile.age'] = age;
    if (weight !== undefined) updateData['profile.weight'] = weight;
    if (height !== undefined) updateData['profile.height'] = height;
    if (gender !== undefined) updateData['profile.gender'] = gender;
    if (activityLevel !== undefined) updateData['profile.activityLevel'] = activityLevel;
    if (goal !== undefined) updateData['profile.goal'] = goal;

    const user = await User.findByIdAndUpdate(
      req.user!._id,
      { $set: updateData },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        email: user.email,
        profile: user.profile,
      },
    });
  } catch (error: any) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export default withAuth(handler);

