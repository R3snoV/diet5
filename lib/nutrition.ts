/**
 * Nutrition Calculation Functions
 * Contains formulas for BMR, TDEE, and macronutrient calculations
 */

export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Goal = 'gain' | 'lose' | 'maintain';

/**
 * Calculate Basal Metabolic Rate (BMR) using Mifflin-St Jeor Equation
 * @param weight - Weight in kg
 * @param height - Height in cm
 * @param age - Age in years
 * @param gender - 'male' or 'female'
 * @returns BMR in calories per day
 */
export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  gender: Gender
): number {
  // Mifflin-St Jeor Equation
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

/**
 * Activity Multipliers for TDEE calculation
 */
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2, // Little or no exercise
  light: 1.375, // Light exercise 1-3 days/week
  moderate: 1.55, // Moderate exercise 3-5 days/week
  active: 1.725, // Hard exercise 6-7 days/week
  very_active: 1.9, // Very hard exercise, physical job
};

/**
 * Calculate Total Daily Energy Expenditure (TDEE)
 * @param bmr - Basal Metabolic Rate
 * @param activityLevel - Activity level
 * @returns TDEE in calories per day
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

/**
 * Calculate target calories based on goal
 * @param tdee - Total Daily Energy Expenditure
 * @param goal - 'gain', 'lose', or 'maintain'
 * @returns Target calories per day
 */
export function calculateTargetCalories(tdee: number, goal: Goal): number {
  switch (goal) {
    case 'gain':
      // Bulking: add 300-500 calories (we'll use 400)
      return Math.round(tdee + 400);
    case 'lose':
      // Cutting: subtract 300-500 calories (we'll use 400)
      return Math.round(tdee - 400);
    case 'maintain':
      return Math.round(tdee);
    default:
      return Math.round(tdee);
  }
}

/**
 * Calculate macronutrient targets
 * Standard fitness formulas:
 * - Protein: 2.2g per kg bodyweight (or 30% of calories)
 * - Fats: 25% of calories
 * - Carbs: Remaining calories
 * 
 * @param targetCalories - Target daily calories
 * @param weight - Body weight in kg
 * @returns Object with protein, carbs, and fat in grams
 */
export function calculateMacros(
  targetCalories: number,
  weight: number
): { protein: number; carbs: number; fat: number } {
  // Protein: 2.2g per kg bodyweight (minimum) or 30% of calories, whichever is higher
  const proteinFromWeight = weight * 2.2;
  const proteinFromCalories = (targetCalories * 0.3) / 4; // 4 calories per gram
  const protein = Math.max(proteinFromWeight, proteinFromCalories);

  // Fats: 25% of calories (9 calories per gram)
  const fat = (targetCalories * 0.25) / 9;

  // Carbs: Remaining calories (4 calories per gram)
  const remainingCalories = targetCalories - (protein * 4) - (fat * 9);
  const carbs = remainingCalories / 4;

  return {
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
  };
}

/**
 * Calculate all nutrition metrics for a user
 * @param weight - Weight in kg
 * @param height - Height in cm
 * @param age - Age in years
 * @param gender - 'male' or 'female'
 * @param activityLevel - Activity level
 * @param goal - Goal
 * @returns Complete nutrition profile
 */
export function calculateNutritionProfile(
  weight: number,
  height: number,
  age: number,
  gender: Gender,
  activityLevel: ActivityLevel,
  goal: Goal
) {
  const bmr = calculateBMR(weight, height, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  const targetCalories = calculateTargetCalories(tdee, goal);
  const macros = calculateMacros(targetCalories, weight);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    macros,
  };
}

