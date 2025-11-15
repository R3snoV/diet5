/**
 * Dashboard Page
 * Main dashboard showing calories, macros, and progress chart
 */
import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import AddProgress from '@/components/AddProgress';
import { apiRequest } from '@/lib/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface NutritionData {
  bmr: number;
  tdee: number;
  targetCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
}

interface ProgressEntry {
  id: string;
  weight: number;
  date: string;
}

export default function Dashboard() {
  const [nutrition, setNutrition] = useState<NutritionData | null>(null);
  const [progress, setProgress] = useState<ProgressEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [nutritionData, progressData] = await Promise.all([
        apiRequest<{ nutrition: NutritionData }>('/api/nutrition/calculate').catch(() => null),
        apiRequest<{ progress: ProgressEntry[] }>('/api/progress/get').catch(() => ({ progress: [] })),
      ]);

      if (nutritionData) {
        setNutrition(nutritionData.nutrition);
      } else {
        setError('Please complete your profile to see nutrition data');
      }

      if (progressData) {
        setProgress(progressData.progress);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: progress
      .slice()
      .reverse()
      .map((entry) => new Date(entry.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Weight (kg)',
        data: progress
          .slice()
          .reverse()
          .map((entry) => entry.weight),
        borderColor: 'rgb(14, 165, 233)',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Weight Progress',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        {error && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {nutrition && (
          <>
            {/* Nutrition Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Target Calories</h3>
                <p className="text-3xl font-bold text-primary-600">{nutrition.targetCalories}</p>
                <p className="text-xs text-gray-500 mt-1">kcal/day</p>
              </div>

              <div className="card">
                <h3 className="text-sm font-medium text-gray-500 mb-2">BMR</h3>
                <p className="text-3xl font-bold text-gray-700">{nutrition.bmr}</p>
                <p className="text-xs text-gray-500 mt-1">kcal/day</p>
              </div>

              <div className="card">
                <h3 className="text-sm font-medium text-gray-500 mb-2">TDEE</h3>
                <p className="text-3xl font-bold text-gray-700">{nutrition.tdee}</p>
                <p className="text-xs text-gray-500 mt-1">kcal/day</p>
              </div>

              <div className="card">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Activity Level</h3>
                <p className="text-lg font-semibold text-gray-700 capitalize">
                  {nutrition.tdee / nutrition.bmr < 1.3
                    ? 'Sedentary'
                    : nutrition.tdee / nutrition.bmr < 1.5
                    ? 'Light'
                    : nutrition.tdee / nutrition.bmr < 1.7
                    ? 'Moderate'
                    : nutrition.tdee / nutrition.bmr < 1.9
                    ? 'Active'
                    : 'Very Active'}
                </p>
              </div>
            </div>

            {/* Macros */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Macronutrients</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Protein</span>
                    <span className="text-sm font-bold text-gray-900">{nutrition.macros.protein}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${Math.min((nutrition.macros.protein / 200) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Carbs</span>
                    <span className="text-sm font-bold text-gray-900">{nutrition.macros.carbs}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${Math.min((nutrition.macros.carbs / 400) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Fats</span>
                    <span className="text-sm font-bold text-gray-900">{nutrition.macros.fat}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-600 h-2 rounded-full"
                      style={{ width: `${Math.min((nutrition.macros.fat / 100) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Add Progress */}
        <AddProgress onSuccess={loadData} />

        {/* Progress Chart */}
        {progress.length > 0 && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Weight Progress</h2>
            <Line data={chartData} options={chartOptions} />
          </div>
        )}

        {progress.length === 0 && (
          <div className="card text-center py-8">
            <p className="text-gray-500">No progress data yet. Add your first weight entry above!</p>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

