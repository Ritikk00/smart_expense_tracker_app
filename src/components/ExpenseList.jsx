import React from 'react';
import { getCategoryById } from '../constants/categories';
import { formatDate, groupExpensesByDate } from '../utils/dateUtils';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="text-5xl mb-4">📭</div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No Expenses Found</h3>
        <p className="text-slate-600">Start adding expenses to track your spending</p>
      </div>
    );
  }

  const groupedExpenses = groupExpensesByDate(expenses);

  return (
    <div className="space-y-6">
      {Object.entries(groupedExpenses).map(([dateKey, dateExpenses]) => (
        <div key={dateKey} className="card overflow-hidden">
          {/* Date Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">{dateKey}</h3>
            <p className="text-sm text-slate-600">
              {dateExpenses.length} {dateExpenses.length === 1 ? 'expense' : 'expenses'}
            </p>
          </div>

          {/* Expenses List */}
          <div className="divide-y divide-slate-200">
            {dateExpenses.map(expense => {
              const category = getCategoryById(expense.category);

              return (
                <div key={expense.id} className="p-6 hover:bg-slate-50 transition-colors duration-200">
                  <div className="flex items-start justify-between gap-4">
                    {/* Category & Details */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`px-4 py-3 rounded-lg text-2xl flex items-center justify-center ${category.color}`}>
                        {category.icon}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-slate-900">{category.label}</h4>
                          {expense.note && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                              {expense.note}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500">
                          {new Date(expense.date).toLocaleDateString('en-IN', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Amount & Action */}
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">
                          ₹{expense.amount.toFixed(2)}
                        </p>
                      </div>

                      <button
                        onClick={() => onDeleteExpense(expense.id)}
                        className="btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Date Total */}
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
            <div className="text-right">
              <p className="text-sm text-slate-600 mb-1">Daily Total</p>
              <p className="text-xl font-bold text-slate-900">
                ₹{dateExpenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
