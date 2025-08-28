/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user data structure
  const [users, setUsers] = useState([]);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('guardify_user');
    const savedUsers = localStorage.getItem('guardify_users');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }

    setLoading(false);
  }, []);

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('guardify_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('guardify_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('guardify_users', JSON.stringify(users));
  }, [users]);

  const login = async (email, password) => {
    setLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      const updatedUser = {
        ...foundUser,
        lastLogin: new Date()
      };

      setUser(updatedUser);

      // Update user in users array
      setUsers(prev => prev.map(u => u.id === foundUser.id ? updatedUser : u));

      setLoading(false);
      return { success: true };
    } else {
      setLoading(false);
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const register = async (userData) => {
    setLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check if user already exists
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      setLoading(false);
      return { success: false, error: 'User with this email already exists' };
    }

    const newUser = {
      id: Date.now().toString(),
      email: userData.email,
      password: userData.password,
      name: userData.name,
      avatar: null,
      subscription: 'free',
      subscriptionExpires: null,
      createdAt: new Date(),
      lastLogin: new Date(),
      preferences: {
        theme: 'light',
        currency: 'USD',
        notifications: true,
        aiInsights: false // Free users get limited AI features
      },
      stats: {
        totalTransactions: 0,
        monthlySavings: 0,
        budgetCategories: 0,
        aiRecommendations: 0
      }
    };

    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    setLoading(false);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('guardify_user');
  };

  const updateUser = (updates) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
  };

  const upgradeSubscription = (plan) => {
    if (!user) return;

    const planDetails = {
      premium: {
        price: 9.99,
        duration: 30, // days
        features: ['unlimited_transactions', 'ai_insights', 'advanced_forecasting', 'export_reports']
      },
      pro: {
        price: 19.99,
        duration: 30,
        features: ['premium_features', 'family_accounts', 'investment_tracking', 'priority_support']
      }
    };

    const subscriptionExpires = new Date(Date.now() + planDetails[plan].duration * 24 * 60 * 60 * 1000);

    updateUser({
      subscription: plan,
      subscriptionExpires,
      preferences: {
        ...user.preferences,
        aiInsights: true
      }
    });
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    upgradeSubscription,
    isAuthenticated: !!user,
    isPremium: user?.subscription === 'premium' || user?.subscription === 'pro',
    isPro: user?.subscription === 'pro'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
