import React, { useState, useEffect } from 'react';
import './App.css';
import { useLocalStorage } from './hooks/useLocalStorage';
import { filterAndSortExpenses } from './utils/filterUtils';
import ExpenseForm from './components/ExpenseForm';
import FilterPanel from './components/FilterPanel';
import ExpenseList from './components/ExpenseList';
import ChartContainer from './components/ChartContainer';
import StatsCard from './components/StatsCard';

function App() {
  const { expenses, addExpense, deleteExpense, isLoaded } = useLocalStorage();
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [filters, setFilters] = useState({
    category: 'all',
    startDate: '',
    endDate: '',
    minAmount: null,
    maxAmount: null,
    sortBy: 'recent',
  });
  const [activeTab, setActiveTab] = useState('expenses');

  // Update filtered expenses whenever expenses or filters change
  useEffect(() => {
    if (isLoaded) {
      const filtered = filterAndSortExpenses(expenses, filters);
      setFilteredExpenses(filtered);
    }
  }, [expenses, filters, isLoaded]);

  const handleAddExpense = (expenseData) => {
    addExpense(expenseData);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
            <div className="animate-spin">💰</div>
          </div>
          <p className="text-slate-600 font-medium">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">💼</div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Smart Expense Tracker</h1>
                <p className="text-sm text-slate-600 mt-1">Track, analyze, and optimize your spending</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Statistics */}
        <section className="mb-8">
          <StatsCard expenses={filteredExpenses} />
        </section>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('expenses')}
            className={`px-6 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'expenses'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            💸 Expenses
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'analytics'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            📊 Analytics
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'expenses' ? (
              <>
                <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Expense List
                    </h2>
                    {filteredExpenses.length > 0 && (
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {filteredExpenses.length} {filteredExpenses.length === 1 ? 'expense' : 'expenses'}
                      </span>
                    )}
                  </div>
                  <ExpenseList
                    expenses={filteredExpenses}
                    onDeleteExpense={deleteExpense}
                  />
                </div>
              </>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Analytics & Insights</h2>
                <ChartContainer expenses={filteredExpenses} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-slate-600 text-sm">
              © 2025 Smart Expense Tracker. All your data is stored locally on your device.
            </p>
            <p className="text-slate-500 text-xs mt-4 md:mt-0">
              Built with React, Tailwind CSS & Recharts
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
