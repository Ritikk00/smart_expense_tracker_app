import React from 'react';
import { getExpenseStats } from '../utils/filterUtils';

const StatsCard = ({ expenses }) => {
  const stats = getExpenseStats(expenses);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* Total Expenses Card */}
      <div className="card p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold opacity-90">Total Spent</h3>
          <span className="text-2xl">💰</span>
        </div>
        <p className="text-3xl font-bold">₹{stats.total.toFixed(2)}</p>
        <p className="text-xs opacity-75 mt-2">{stats.count} transactions</p>
      </div>

      {/* Average Expense Card */}
      <div className="card p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold opacity-90">Average Expense</h3>
          <span className="text-2xl">📊</span>
        </div>
        <p className="text-3xl font-bold">₹{stats.average}</p>
        <p className="text-xs opacity-75 mt-2">per transaction</p>
      </div>

      {/* Highest Expense Card */}
      <div className="card p-6 bg-gradient-to-br from-red-500 to-red-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold opacity-90">Highest Expense</h3>
          <span className="text-2xl">📈</span>
        </div>
        <p className="text-3xl font-bold">₹{stats.highest}</p>
        <p className="text-xs opacity-75 mt-2">single transaction</p>
      </div>

      {/* Lowest Expense Card */}
      <div className="card p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold opacity-90">Lowest Expense</h3>
          <span className="text-2xl">📉</span>
        </div>
        <p className="text-3xl font-bold">₹{stats.lowest}</p>
        <p className="text-xs opacity-75 mt-2">single transaction</p>
      </div>

      {/* Total Count Card */}
      <div className="card p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold opacity-90">Total Count</h3>
          <span className="text-2xl">📝</span>
        </div>
        <p className="text-3xl font-bold">{stats.count}</p>
        <p className="text-xs opacity-75 mt-2">expenses tracked</p>
      </div>
    </div>
  );
};

export default StatsCard;
