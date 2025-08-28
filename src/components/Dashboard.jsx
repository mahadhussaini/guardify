import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  AlertTriangle,
  CheckCircle,
  Target,
  Calendar
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const Dashboard = ({ transactions, budgets }) => {
  // Add null checks for data
  const safeTransactions = transactions || [];
  const safeBudgets = budgets || [];

  // Calculate financial metrics with null checks
  const totalIncome = safeTransactions
    .filter(t => t && t.type === 'income')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const totalExpenses = Math.abs(
    safeTransactions
      .filter(t => t && t.type === 'expense')
      .reduce((sum, t) => sum + (t.amount || 0), 0)
  );

  const netWorth = totalIncome - totalExpenses;
  const savings = netWorth > 0 ? netWorth : 0;

  // Expense by category data with null checks
  const expensesByCategory = safeTransactions
    .filter(t => t && t.type === 'expense')
    .reduce((acc, t) => {
      const category = t.category || 'Other';
      acc[category] = (acc[category] || 0) + Math.abs(t.amount || 0);
      return acc;
    }, {});

  const pieData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    name: category,
    value: amount
  }));

  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  // Budget progress data with null checks
  const budgetProgress = safeBudgets
    .filter(budget => budget && budget.limit > 0)
    .map(budget => ({
      category: budget.category || 'Other',
      spent: budget.spent || 0,
      limit: budget.limit || 1,
      percentage: ((budget.spent || 0) / (budget.limit || 1)) * 100
    }));

  // Mock trend data
  const trendData = [
    { month: 'Jan', income: 3500, expenses: 2800 },
    { month: 'Feb', income: 3500, expenses: 3200 },
    { month: 'Mar', income: 3800, expenses: 2900 },
    { month: 'Apr', income: 3500, expenses: 3100 },
    { month: 'May', income: 3700, expenses: 2750 },
    { month: 'Jun', income: 3500, expenses: 2950 }
  ];

  // AI-powered alerts
  const alerts = [
    {
      type: 'warning',
      title: 'Entertainment Budget Alert',
      message: 'You\'ve spent 73% of your entertainment budget with 2 weeks left in the month.',
      icon: AlertTriangle,
      color: 'warning'
    },
    {
      type: 'success',
      title: 'Savings Goal on Track',
      message: 'Great job! You\'re on track to save $500 this month.',
      icon: CheckCircle,
      color: 'success'
    },
    {
      type: 'info',
      title: 'Grocery Spending Insight',
      message: 'Your grocery spending decreased 15% compared to last month.',
      icon: TrendingDown,
      color: 'primary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
            Financial Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's your financial overview for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-xs sm:text-sm font-medium">
            Last updated: {new Date().toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${totalIncome.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+8.2%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">vs last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${totalExpenses.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">-3.1%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">vs last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Worth</p>
              <p className={`text-2xl font-bold ${netWorth >= 0 ? 'text-primary-600 dark:text-primary-400' : 'text-red-600 dark:text-red-400'}`}>
                ${Math.abs(netWorth).toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+12.5%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">vs last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Savings</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${savings.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <PiggyBank className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <Target className="w-4 h-4 text-primary-500 mr-1" />
            <span className="text-primary-500 font-medium">Goal: $800</span>
          </div>
        </div>
      </div>

      {/* AI Alerts */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          AI Financial Alerts
        </h2>
        <div className="space-y-3">
          {alerts.map((alert, index) => {
            const Icon = alert.icon;
            const colorClasses = {
              warning: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800 text-warning-800 dark:text-warning-200',
              success: 'bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-800 text-success-800 dark:text-success-200',
              primary: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-200'
            };

            return (
              <div
                key={index}
                className={`p-4 rounded-lg border ${colorClasses[alert.color]}`}
              >
                <div className="flex items-start space-x-3">
                  <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">{alert.title}</h3>
                    <p className="text-sm opacity-90 mt-1">{alert.message}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense Categories Pie Chart */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Expenses by Category
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {pieData && pieData.length > 0 ? (
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => value ? [`$${value.toFixed(2)}`, 'Amount'] : ['N/A', 'Amount']} />
                </PieChart>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <PieChart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      No Expense Data
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Add expense transactions to see category breakdown.
                    </p>
                  </div>
                </div>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Income vs Expenses Trend */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Income vs Expenses Trend
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {trendData && trendData.length > 0 ? (
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => value ? [`$${value}`, ''] : ['N/A', '']} />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} name="Income" />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} name="Expenses" />
                </LineChart>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <LineChart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      No Trend Data
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Add transactions to see income and expense trends.
                    </p>
                  </div>
                </div>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Budget Progress
        </h2>
        <div className="space-y-4">
          {budgetProgress.map((budget, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {budget.category}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  ${budget.spent} / ${budget.limit}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    budget.percentage > 90 ? 'bg-red-500' :
                    budget.percentage > 75 ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {budget.percentage.toFixed(1)}% of budget used
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
