/**
 * Meal Plan Generator
 * Generates daily meal plans using simple gym foods
 */

export interface Food {
  name: string;
  calories: number; // per 100g
  protein: number; // per 100g
  carbs: number; // per 100g
  fat: number; // per 100g
  unit: string; // 'g' or 'piece'
}

/**
 * Database of simple gym foods
 */
export const FOOD_DATABASE: Food[] = [
  // Proteins
  { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, unit: 'g' },
  { name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fat: 11, unit: 'piece' },
  { name: 'Tuna (canned)', calories: 116, protein: 26, carbs: 0, fat: 0.8, unit: 'g' },
  { name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, unit: 'g' },
  
  // Carbs
  { name: 'Rice (cooked)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, unit: 'g' },
  { name: 'Oats (dry)', calories: 389, protein: 17, carbs: 66, fat: 7, unit: 'g' },
  
  // Fats
  { name: 'Olive Oil', calories: 884, protein: 0, carbs: 0, fat: 100, unit: 'g' },
  
  // Vegetables
  { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, unit: 'g' },
  { name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, unit: 'g' },
];

/**
 * Get food by name
 */
function getFood(name: string): Food | undefined {
  return FOOD_DATABASE.find((food) => food.name === name);
}

/**
 * Calculate amount of food needed to reach target macros
 */
function calculateFoodAmount(
  food: Food,
  targetCalories: number,
  targetProtein: number,
  targetCarbs: number,
  targetFat: number,
  currentCalories: number,
  currentProtein: number,
  currentCarbs: number,
  currentFat: number
): { amount: number; food: Food } | null {
  // Calculate remaining needs
  const remainingCalories = targetCalories - currentCalories;
  const remainingProtein = targetProtein - currentProtein;
  const remainingCarbs = targetCarbs - currentCarbs;
  const remainingFat = targetFat - currentFat;

  // Determine which macro is most needed
  const proteinRatio = remainingProtein / targetProtein;
  const carbsRatio = remainingCarbs / targetCarbs;
  const fatRatio = remainingFat / targetFat;

  // Calculate amount based on the most needed macro
  let amount = 0;
  if (proteinRatio > carbsRatio && proteinRatio > fatRatio && food.protein > 0) {
    amount = (remainingProtein / food.protein) * 100;
  } else if (carbsRatio > fatRatio && food.carbs > 0) {
    amount = (remainingCarbs / food.carbs) * 100;
  } else if (food.fat > 0) {
    amount = (remainingFat / food.fat) * 100;
  } else {
    amount = (remainingCalories / food.calories) * 100;
  }

  // Limit amount to reasonable portions
  if (amount <= 0 || amount > 1000) return null;

  return { amount: Math.round(amount), food };
}

/**
 * Generate a meal plan for a day
 * @param targetCalories - Target daily calories
 * @param targetProtein - Target protein in grams
 * @param targetCarbs - Target carbs in grams
 * @param targetFat - Target fat in grams
 * @returns Meal plan with breakfast, lunch, dinner, and 2 snacks
 */
export function generateMealPlan(
  targetCalories: number,
  targetProtein: number,
  targetCarbs: number,
  targetFat: number
): {
  breakfast: Array<{ food: Food; amount: number }>;
  lunch: Array<{ food: Food; amount: number }>;
  dinner: Array<{ food: Food; amount: number }>;
  snack1: Array<{ food: Food; amount: number }>;
  snack2: Array<{ food: Food; amount: number }>;
  totals: { calories: number; protein: number; carbs: number; fat: number };
} {
  const meals = {
    breakfast: [] as Array<{ food: Food; amount: number }>,
    lunch: [] as Array<{ food: Food; amount: number }>,
    dinner: [] as Array<{ food: Food; amount: number }>,
    snack1: [] as Array<{ food: Food; amount: number }>,
    snack2: [] as Array<{ food: Food; amount: number }>,
  };

  let currentCalories = 0;
  let currentProtein = 0;
  let currentCarbs = 0;
  let currentFat = 0;

  // Breakfast (30% of daily calories)
  const breakfastTarget = {
    calories: targetCalories * 0.3,
    protein: targetProtein * 0.3,
    carbs: targetCarbs * 0.3,
    fat: targetFat * 0.3,
  };

  // Add oats and eggs for breakfast
  const oats = getFood('Oats (dry)');
  const eggs = getFood('Eggs');
  if (oats && eggs) {
    const oatsAmount = (breakfastTarget.carbs / oats.carbs) * 100;
    meals.breakfast.push({ food: oats, amount: Math.round(oatsAmount) });
    currentCalories += (oatsAmount / 100) * oats.calories;
    currentProtein += (oatsAmount / 100) * oats.protein;
    currentCarbs += (oatsAmount / 100) * oats.carbs;
    currentFat += (oatsAmount / 100) * oats.fat;

    const eggsNeeded = Math.ceil(breakfastTarget.protein / eggs.protein);
    meals.breakfast.push({ food: eggs, amount: eggsNeeded });
    currentCalories += eggsNeeded * eggs.calories;
    currentProtein += eggsNeeded * eggs.protein;
    currentCarbs += eggsNeeded * eggs.carbs;
    currentFat += eggsNeeded * eggs.fat;
  }

  // Lunch (35% of daily calories)
  const lunchTarget = {
    calories: targetCalories * 0.35,
    protein: targetProtein * 0.35,
    carbs: targetCarbs * 0.35,
    fat: targetFat * 0.35,
  };

  const chicken = getFood('Chicken Breast');
  const rice = getFood('Rice (cooked)');
  const broccoli = getFood('Broccoli');
  if (chicken && rice && broccoli) {
    const chickenAmount = ((lunchTarget.protein - currentProtein * 0.1) / chicken.protein) * 100;
    meals.lunch.push({ food: chicken, amount: Math.round(chickenAmount) });
    currentCalories += (chickenAmount / 100) * chicken.calories;
    currentProtein += (chickenAmount / 100) * chicken.protein;
    currentCarbs += (chickenAmount / 100) * chicken.carbs;
    currentFat += (chickenAmount / 100) * chicken.fat;

    const riceAmount = ((lunchTarget.carbs - currentCarbs * 0.1) / rice.carbs) * 100;
    meals.lunch.push({ food: rice, amount: Math.round(riceAmount) });
    currentCalories += (riceAmount / 100) * rice.calories;
    currentProtein += (riceAmount / 100) * rice.protein;
    currentCarbs += (riceAmount / 100) * rice.carbs;
    currentFat += (riceAmount / 100) * rice.fat;

    meals.lunch.push({ food: broccoli, amount: 200 }); // 200g vegetables
    currentCalories += 2 * broccoli.calories;
    currentProtein += 2 * broccoli.protein;
    currentCarbs += 2 * broccoli.carbs;
    currentFat += 2 * broccoli.fat;
  }

  // Dinner (30% of daily calories)
  const dinnerTarget = {
    calories: targetCalories * 0.3,
    protein: targetProtein * 0.3,
    carbs: targetCarbs * 0.3,
    fat: targetFat * 0.3,
  };

  const tuna = getFood('Tuna (canned)');
  if (tuna && rice && broccoli) {
    const tunaAmount = ((dinnerTarget.protein - currentProtein * 0.1) / tuna.protein) * 100;
    meals.dinner.push({ food: tuna, amount: Math.round(tunaAmount) });
    currentCalories += (tunaAmount / 100) * tuna.calories;
    currentProtein += (tunaAmount / 100) * tuna.protein;
    currentCarbs += (tunaAmount / 100) * tuna.carbs;
    currentFat += (tunaAmount / 100) * tuna.fat;

    const riceAmount2 = ((dinnerTarget.carbs - currentCarbs * 0.1) / rice.carbs) * 100;
    meals.dinner.push({ food: rice, amount: Math.round(riceAmount2) });
    currentCalories += (riceAmount2 / 100) * rice.calories;
    currentProtein += (riceAmount2 / 100) * rice.protein;
    currentCarbs += (riceAmount2 / 100) * rice.carbs;
    currentFat += (riceAmount2 / 100) * rice.fat;

    meals.dinner.push({ food: broccoli, amount: 200 });
    currentCalories += 2 * broccoli.calories;
    currentProtein += 2 * broccoli.protein;
    currentCarbs += 2 * broccoli.carbs;
    currentFat += 2 * broccoli.fat;
  }

  // Snack 1 (2.5% of daily calories)
  const snackTarget = {
    calories: targetCalories * 0.025,
    protein: targetProtein * 0.025,
    carbs: targetCarbs * 0.025,
    fat: targetFat * 0.025,
  };

  const greekYogurt = getFood('Greek Yogurt');
  if (greekYogurt) {
    const yogurtAmount = (snackTarget.protein / greekYogurt.protein) * 100;
    meals.snack1.push({ food: greekYogurt, amount: Math.round(yogurtAmount) });
    currentCalories += (yogurtAmount / 100) * greekYogurt.calories;
    currentProtein += (yogurtAmount / 100) * greekYogurt.protein;
    currentCarbs += (yogurtAmount / 100) * greekYogurt.carbs;
    currentFat += (yogurtAmount / 100) * greekYogurt.fat;
  }

  // Snack 2 (2.5% of daily calories)
  if (eggs) {
    const eggsNeeded2 = Math.ceil(snackTarget.protein / eggs.protein);
    meals.snack2.push({ food: eggs, amount: eggsNeeded2 });
    currentCalories += eggsNeeded2 * eggs.calories;
    currentProtein += eggsNeeded2 * eggs.protein;
    currentCarbs += eggsNeeded2 * eggs.carbs;
    currentFat += eggsNeeded2 * eggs.fat;
  }

  // Add olive oil to reach fat targets if needed
  const oliveOil = getFood('Olive Oil');
  const remainingFat = targetFat - currentFat;
  if (oliveOil && remainingFat > 5) {
    const oilAmount = (remainingFat / oliveOil.fat) * 100;
    meals.lunch.push({ food: oliveOil, amount: Math.round(oilAmount) });
    currentCalories += (oilAmount / 100) * oliveOil.calories;
    currentFat += (oilAmount / 100) * oliveOil.fat;
  }

  return {
    ...meals,
    totals: {
      calories: Math.round(currentCalories),
      protein: Math.round(currentProtein),
      carbs: Math.round(currentCarbs),
      fat: Math.round(currentFat),
    },
  };
}

