/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);

  // Ensure data is never null or undefined
  const safeTransactions = transactions || [];
  const safeBudgets = budgets || [];

  // Load user data when user logs in
  useEffect(() => {
    if (user) {
      const userDataKey = `guardify_data_${user.id}`;
      const savedData = localStorage.getItem(userDataKey);

      if (savedData) {
        const { transactions: savedTransactions, budgets: savedBudgets } = JSON.parse(savedData);

        // Convert date strings back to Date objects
        const processedTransactions = savedTransactions.map(t => ({
          ...t,
          date: new Date(t.date)
        }));

        setTransactions(processedTransactions);
        setBudgets(savedBudgets);
      } else {
        // Initialize with sample data for new users
        const sampleTransactions = [
          {
            id: '1',
            amount: -85.32,
            category: 'Groceries',
            description: 'Weekly grocery shopping',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
            type: 'expense'
          },
          {
            id: '2',
            amount: user.subscription === 'free' ? 3000 : 3500,
            category: 'Salary',
            description: 'Monthly salary',
            date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
            type: 'income'
          },
          {
            id: '3',
            amount: -45.99,
            category: 'Entertainment',
            description: 'Movie tickets',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            type: 'expense'
          }
        ];

        const sampleBudgets = [
          { category: 'Groceries', limit: 400, spent: 285.32 },
          { category: 'Entertainment', limit: 200, spent: 145.99 },
          { category: 'Transportation', limit: 300, spent: 89.50 },
          { category: 'Dining', limit: 250, spent: 178.20 }
        ];

        setTransactions(sampleTransactions);
        setBudgets(sampleBudgets);
      }
    } else {
      // Clear data when user logs out
      setTransactions([]);
      setBudgets([]);
    }
  }, [user]);

  // Save data whenever it changes
  useEffect(() => {
    if (user && (transactions.length > 0 || budgets.length > 0)) {
      const userDataKey = `guardify_data_${user.id}`;
      const dataToSave = {
        transactions,
        budgets,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(userDataKey, JSON.stringify(dataToSave));
    }
  }, [user, transactions, budgets]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date(transaction.date)
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updates) => {
    setTransactions(prev => prev.map(t =>
      t.id === id ? { ...t, ...updates } : t
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (updatedBudget) => {
    setBudgets(prev => prev.map(budget =>
      budget.category === updatedBudget.category ? updatedBudget : budget
    ));
  };

  const addBudget = (newBudget) => {
    setBudgets(prev => [...prev, newBudget]);
  };

  const deleteBudget = (category) => {
    setBudgets(prev => prev.filter(budget => budget.category !== category));
  };

  // Calculate financial metrics
  const financialMetrics = {
    totalIncome: transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),

    totalExpenses: Math.abs(
      transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)
    ),

    netWorth: (() => {
      const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = Math.abs(
        transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)
      );
      return income - expenses;
    })(),

    monthlyIncome: (() => {
      const thisMonth = new Date();
      thisMonth.setDate(1);
      return transactions
        .filter(t => t.type === 'income' && new Date(t.date) >= thisMonth)
        .reduce((sum, t) => sum + t.amount, 0);
    })(),

    monthlyExpenses: (() => {
      const thisMonth = new Date();
      thisMonth.setDate(1);
      return Math.abs(
        transactions
          .filter(t => t.type === 'expense' && new Date(t.date) >= thisMonth)
          .reduce((sum, t) => sum + t.amount, 0)
      );
    })()
  };

  const value = {
    transactions: safeTransactions,
    budgets: safeBudgets,
    financialMetrics,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateBudget,
    addBudget,
    deleteBudget
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
