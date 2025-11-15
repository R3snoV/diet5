/**
 * Meal Plan Page
 * Displays daily meal plan with breakfast, lunch, dinner, and snacks
 */
import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { apiRequest } from '@/lib/api';

interface Food {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  unit: string;
}

interface MealItem {
  food: Food;
  amount: number;
}

interface MealPlan {
  breakfast: MealItem[];
  lunch: MealItem[];
  dinner: MealItem[];
  snack1: MealItem[];
  snack2: MealItem[];
  totals: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export default function MealPlan() {
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMealPlan();
  }, []);

  const loadMealPlan = async () => {
    try {
      setLoading(true);
      const data = await apiRequest<{ mealPlan: MealPlan }>('/api/meal-plan/generate');
      setMealPlan(data.mealPlan);
    } catch (err: any) {
      setError(err.message || 'Failed to load meal plan');
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount: number, unit: string) => {
    if (unit === 'piece') {
      return `${amount} ${amount === 1 ? 'piece' : 'pieces'}`;
    }
    return `${amount}g`;
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading meal plan...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="card">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!mealPlan) {
    return null;
  }

  const MealSection = ({ title, items }: { title: string; items: MealItem[] }) => (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
            <div>
              <p className="font-medium text-gray-900">{item.food.name}</p>
              <p className="text-sm text-gray-500">
                {formatAmount(item.amount, item.food.unit)}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">
                {Math.round((item.amount / (item.food.unit === 'piece' ? 1 : 100)) * item.food.calories)} kcal
              </p>
              <p className="text-xs text-gray-500">
                P: {Math.round((item.amount / (item.food.unit === 'piece' ? 1 : 100)) * item.food.protein)}g
                {' '}C: {Math.round((item.amount / (item.food.unit === 'piece' ? 1 : 100)) * item.food.carbs)}g
                {' '}F: {Math.round((item.amount / (item.food.unit === 'piece' ? 1 : 100)) * item.food.fat)}g
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Daily Meal Plan</h1>
          <button
            onClick={loadMealPlan}
            className="btn btn-secondary"
          >
            Refresh
          </button>
        </div>

        {/* Totals Card */}
        <div className="card bg-primary-50 border-primary-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Daily Totals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Calories</p>
              <p className="text-2xl font-bold text-primary-600">{mealPlan.totals.calories}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Protein</p>
              <p className="text-2xl font-bold text-gray-900">{mealPlan.totals.protein}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Carbs</p>
              <p className="text-2xl font-bold text-gray-900">{mealPlan.totals.carbs}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Fats</p>
              <p className="text-2xl font-bold text-gray-900">{mealPlan.totals.fat}g</p>
            </div>
          </div>
        </div>

        {/* Meals */}
        <MealSection title="🍳 Breakfast" items={mealPlan.breakfast} />
        <MealSection title="🍽️ Lunch" items={mealPlan.lunch} />
        <MealSection title="🌙 Dinner" items={mealPlan.dinner} />
        <MealSection title="🥤 Snack 1" items={mealPlan.snack1} />
        <MealSection title="🥤 Snack 2" items={mealPlan.snack2} />
      </div>
    </ProtectedRoute>
  );
}

