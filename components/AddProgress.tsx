/**
 * Add Progress Component
 * Form to add weight progress entries
 */
import React, { useState } from 'react';
import { apiRequest } from '@/lib/api';

interface AddProgressProps {
  onSuccess: () => void;
}

export default function AddProgress({ onSuccess }: AddProgressProps) {
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await apiRequest('/api/progress/add', {
        method: 'POST',
        body: JSON.stringify({ weight: parseFloat(weight), date }),
      });

      setMessage('Weight entry added successfully!');
      setWeight('');
      setDate(new Date().toISOString().split('T')[0]);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to add progress entry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Add Weight Entry</h3>
      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded mb-4">
          {message}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            id="weight"
            min="30"
            max="300"
            step="0.1"
            required
            className="input"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            id="date"
            required
            className="input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? 'Adding...' : 'Add Entry'}
        </button>
      </form>
    </div>
  );
}

