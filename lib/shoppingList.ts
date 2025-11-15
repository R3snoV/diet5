/**
 * Shopping List Generator
 * Generates a weekly shopping list based on meal plan
 */

import { Food } from './mealPlan';

export interface ShoppingListItem {
  food: string;
  totalAmount: number;
  unit: string;
}

/**
 * Generate weekly shopping list from meal plan
 * @param mealPlan - Daily meal plan
 * @returns Weekly shopping list
 */
export function generateShoppingList(mealPlan: {
  breakfast: Array<{ food: Food; amount: number }>;
  lunch: Array<{ food: Food; amount: number }>;
  dinner: Array<{ food: Food; amount: number }>;
  snack1: Array<{ food: Food; amount: number }>;
  snack2: Array<{ food: Food; amount: number }>;
}): ShoppingListItem[] {
  const weeklyItems: Map<string, { amount: number; unit: string }> = new Map();

  // Multiply daily amounts by 7 for weekly
  const meals = [
    ...mealPlan.breakfast,
    ...mealPlan.lunch,
    ...mealPlan.dinner,
    ...mealPlan.snack1,
    ...mealPlan.snack2,
  ];

  meals.forEach((item) => {
    const foodName = item.food.name;
    const weeklyAmount = item.amount * 7;

    if (weeklyItems.has(foodName)) {
      const existing = weeklyItems.get(foodName)!;
      existing.amount += weeklyAmount;
    } else {
      weeklyItems.set(foodName, {
        amount: weeklyAmount,
        unit: item.food.unit,
      });
    }
  });

  // Convert to array and format
  const shoppingList: ShoppingListItem[] = Array.from(weeklyItems.entries()).map(
    ([food, data]) => ({
      food,
      totalAmount: Math.round(data.amount),
      unit: data.unit,
    })
  );

  // Sort by food name
  shoppingList.sort((a, b) => a.food.localeCompare(b.food));

  return shoppingList;
}

