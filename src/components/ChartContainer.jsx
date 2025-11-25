import React from 'react';
import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { getCategoryById, getCategoryColor } from '../constants/categories';

const ChartContainer = ({ expenses }) => {
  if (expenses.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="text-5xl mb-4">📊</div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No Data to Display</h3>
        <p className="text-slate-600">Add expenses to see charts and analytics</p>
      </div>
    );
  }

  // Calculate category-wise expenses
  const categoryData = Object.entries(
    expenses.reduce((acc, expense) => {
      const category = getCategoryById(expense.category);
      if (!acc[expense.category]) {
        acc[expense.category] = {
          name: category.label,
          value: 0,
          count: 0,
        };
      }
      acc[expense.category].value += expense.amount;
      acc[expense.category].count += 1;
      return acc;
    }, {})
  ).map(([key, data]) => ({
    ...data,
    key,
  }));

  // Calculate monthly expenses
  const monthlyData = Object.entries(
    expenses.reduce((acc, expense) => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = new Intl.DateTimeFormat('en-IN', { year: 'numeric', month: 'short' }).format(date);

      if (!acc[monthKey]) {
        acc[monthKey] = { name: monthName, amount: 0, expenses: 0 };
      }
      acc[monthKey].amount += expense.amount;
      acc[monthKey].expenses += 1;
      return acc;
    }, {})
  ).map(([, data]) => data)
    .reverse();

  const COLORS = categoryData.map(item => getCategoryColor(item.key));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-lg">
          <p className="font-semibold text-slate-900">{payload[0].payload.name || label}</p>
          <p className="text-sm text-slate-600">
            {payload[0].name}: ₹{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Pie Chart */}
      <div className="card p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Category-wise Expense Distribution</h3>
        <div className="h-96 flex justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ₹${value.toFixed(0)} (${(percent * 100).toFixed(1)}%)`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                content={<CustomTooltip />}
                formatter={(value) => `₹${value.toFixed(2)}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      {monthlyData.length > 0 && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Monthly Spending Trend</h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  formatter={(value) => `₹${value.toFixed(2)}`}
                  cursor={{ fill: 'rgba(51, 65, 85, 0.05)' }}
                />
                <Legend />
                <Bar
                  dataKey="amount"
                  fill="#3b82f6"
                  name="Total Spending"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Category Summary Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
          <h3 className="text-xl font-bold text-slate-900">Category Summary</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Expenses</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Total Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {categoryData.map((category, index) => {
                const totalAmount = categoryData.reduce((sum, cat) => sum + cat.value, 0);
                const percentage = ((category.value / totalAmount) * 100).toFixed(1);

                return (
                  <tr key={category.key} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium text-slate-900">{category.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{category.count}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">₹{category.value.toFixed(2)}</td>
                    <td className="px-6 py-4 text-slate-600">{percentage}%</td>
                  </tr>
                );
              })}
              <tr className="bg-slate-50 font-bold">
                <td className="px-6 py-4 text-slate-900">Total</td>
                <td className="px-6 py-4 text-slate-900">{expenses.length}</td>
                <td className="px-6 py-4 text-slate-900">
                  ₹{categoryData.reduce((sum, cat) => sum + cat.value, 0).toFixed(2)}
                </td>
                <td className="px-6 py-4 text-slate-900">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ChartContainer;
