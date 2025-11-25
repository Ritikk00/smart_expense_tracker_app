import { useState, useEffect } from 'react';

const STORAGE_KEY = 'smartExpenseTracker_expenses';

export const useLocalStorage = () => {
  const [expenses, setExpenses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem(STORAGE_KEY);
    if (savedExpenses) {
      try {
        setExpenses(JSON.parse(savedExpenses));
      } catch (error) {
        console.error('Failed to load expenses from localStorage:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    }
  }, [expenses, isLoaded]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setExpenses([newExpense, ...expenses]);
    return newExpense;
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const updateExpense = (id, updatedData) => {
    setExpenses(expenses.map(expense =>
      expense.id === id ? { ...expense, ...updatedData } : expense
    ));
  };

  return {
    expenses,
    addExpense,
    deleteExpense,
    updateExpense,
    isLoaded,
  };
};
