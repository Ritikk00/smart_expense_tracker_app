export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: '🍔', color: 'bg-orange-100 text-orange-700' },
  { id: 'travel', label: 'Travel', icon: '✈️', color: 'bg-blue-100 text-blue-700' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: 'bg-pink-100 text-pink-700' },
  { id: 'bills', label: 'Bills & Utilities', icon: '💡', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬', color: 'bg-purple-100 text-purple-700' },
  { id: 'health', label: 'Health & Fitness', icon: '🏥', color: 'bg-green-100 text-green-700' },
  { id: 'education', label: 'Education', icon: '📚', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'others', label: 'Others', icon: '📌', color: 'bg-gray-100 text-gray-700' },
];

export const getCategoryById = (id) => {
  return EXPENSE_CATEGORIES.find(cat => cat.id === id) || EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1];
};

export const getCategoryColor = (categoryId) => {
  const category = getCategoryById(categoryId);
  const colorMap = {
    food: '#ea580c',
    travel: '#3b82f6',
    shopping: '#ec4899',
    bills: '#eab308',
    entertainment: '#a855f7',
    health: '#22c55e',
    education: '#6366f1',
    others: '#6b7280',
  };
  return colorMap[categoryId] || colorMap.others;
};
