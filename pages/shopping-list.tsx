/**
 * Shopping List Page
 * Displays weekly shopping list based on meal plan
 */
import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { apiRequest } from '@/lib/api';

interface ShoppingListItem {
  food: string;
  totalAmount: number;
  unit: string;
}

export default function ShoppingList() {
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadShoppingList();
  }, []);

  const loadShoppingList = async () => {
    try {
      setLoading(true);
      const data = await apiRequest<{ shoppingList: ShoppingListItem[] }>('/api/shopping-list/generate');
      setShoppingList(data.shoppingList);
    } catch (err: any) {
      setError(err.message || 'Failed to load shopping list');
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount: number, unit: string) => {
    if (unit === 'piece') {
      return `${amount} ${amount === 1 ? 'piece' : 'pieces'}`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}kg`;
    }
    return `${amount}g`;
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading shopping list...</p>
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

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Weekly Shopping List</h1>
            <p className="text-gray-600 mt-2">Based on your meal plan for 7 days</p>
          </div>
          <button
            onClick={loadShoppingList}
            className="btn btn-secondary"
          >
            Refresh
          </button>
        </div>

        {shoppingList.length === 0 ? (
          <div className="card text-center py-8">
            <p className="text-gray-500">No items in shopping list. Complete your profile first!</p>
          </div>
        ) : (
          <div className="card">
            <ul className="space-y-3">
              {shoppingList.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-3 h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="font-medium text-gray-900">{item.food}</span>
                  </div>
                  <span className="text-gray-600 font-medium">
                    {formatAmount(item.totalAmount, item.unit)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            💡 <strong>Tip:</strong> Check off items as you shop. This list is generated based on your current meal plan and will update when you refresh.
          </p>
        </div>
      </div>
    </ProtectedRoute>
  );
}

