import { isDateInRange, isAmountInRange } from './dateUtils';

export const filterAndSortExpenses = (expenses, filters) => {
  let filtered = [...expenses];

  // Apply category filter
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(expense => expense.category === filters.category);
  }

  // Apply date range filter
  if (filters.startDate || filters.endDate) {
    filtered = filtered.filter(expense =>
      isDateInRange(expense.date, filters.startDate, filters.endDate)
    );
  }

  // Apply amount range filter
  if (filters.minAmount !== null || filters.maxAmount !== null) {
    filtered = filtered.filter(expense =>
      isAmountInRange(expense.amount, filters.minAmount, filters.maxAmount)
    );
  }

  // Apply sorting
  switch (filters.sortBy) {
    case 'oldest':
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'highest':
      filtered.sort((a, b) => b.amount - a.amount);
      break;
    case 'lowest':
      filtered.sort((a, b) => a.amount - b.amount);
      break;
    case 'recent':
    default:
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
  }

  return filtered;
};

export const calculateTotalAmount = (expenses) => {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
};

export const calculateCategoryTotal = (expenses, categoryId) => {
  return expenses
    .filter(expense => expense.category === categoryId)
    .reduce((total, expense) => total + expense.amount, 0);
};

export const getExpenseStats = (expenses) => {
  const total = calculateTotalAmount(expenses);
  const count = expenses.length;
  const average = count > 0 ? total / count : 0;
  const highest = count > 0 ? Math.max(...expenses.map(e => e.amount)) : 0;
  const lowest = count > 0 ? Math.min(...expenses.map(e => e.amount)) : 0;

  return {
    total,
    count,
    average: average.toFixed(2),
    highest: highest.toFixed(2),
    lowest: lowest.toFixed(2),
  };
};
