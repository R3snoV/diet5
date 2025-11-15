/**
 * Generate Shopping List API Route
 * Generates a weekly shopping list based on meal plan
 */
import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { withAuth, AuthRequest } from '@/middleware/auth';
import { calculateNutritionProfile } from '@/lib/nutrition';
import { generateMealPlan } from '@/lib/mealPlan';
import { generateShoppingList } from '@/lib/shoppingList';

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
      });
    }

    // Calculate nutrition targets
    const nutrition = calculateNutritionProfile(
      profile.weight,
      profile.height,
      profile.age,
      profile.gender,
      profile.activityLevel,
      profile.goal
    );

    // Generate meal plan
    const mealPlan = generateMealPlan(
      nutrition.targetCalories,
      nutrition.macros.protein,
      nutrition.macros.carbs,
      nutrition.macros.fat
    );

    // Generate shopping list
    const shoppingList = generateShoppingList(mealPlan);

    res.status(200).json({
      shoppingList,
      mealPlan,
    });
  } catch (error: any) {
    console.error('Shopping list generation error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export default withAuth(handler);

