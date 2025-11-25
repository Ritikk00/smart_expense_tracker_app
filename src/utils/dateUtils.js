export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const groupExpensesByDate = (expenses) => {
  const grouped = {};

  expenses.forEach(expense => {
    const date = new Date(expense.date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    let dateKey;

    if (date.toDateString() === today.toDateString()) {
      dateKey = 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      dateKey = 'Yesterday';
    } else {
      dateKey = new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(date);
    }

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(expense);
  });

  // Sort each group's expenses by most recent first
  Object.keys(grouped).forEach(dateKey => {
    grouped[dateKey].sort((a, b) => new Date(b.date) - new Date(a.date));
  });

  return grouped;
};

export const isDateInRange = (dateString, startDate, endDate) => {
  const date = new Date(dateString);
  if (startDate && date < new Date(startDate)) return false;
  if (endDate) {
    const endDateObj = new Date(endDate);
    endDateObj.setHours(23, 59, 59, 999);
    if (date > endDateObj) return false;
  }
  return true;
};

export const isAmountInRange = (amount, minAmount, maxAmount) => {
  if (minAmount !== null && amount < minAmount) return false;
  if (maxAmount !== null && amount > maxAmount) return false;
  return true;
};
