import React, { useState, useMemo } from 'react';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Lightbulb,
  Target,
  Calendar,
  DollarSign,
  PieChart,
  BarChart3,
  Zap,
  CheckCircle,
  XCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';
import { format, subDays, startOfMonth } from 'date-fns';

const AIInsights = ({ transactions, budgets }) => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // AI Analysis Functions
  const analyzeSpendingPatterns = useMemo(() => {
    const now = new Date();
    const timeFrames = {
      week: subDays(now, 7),
      month: startOfMonth(now),
      quarter: subDays(now, 90),
      year: subDays(now, 365)
    };

    const startDate = timeFrames[selectedTimeFrame];
    const filteredTransactions = transactions.filter(t => 
      new Date(t.date) >= startDate &&
      (selectedCategory === 'all' || t.category === selectedCategory) &&
      t.type === 'expense'
    );

    // Spending by category
    const categorySpending = filteredTransactions.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {});

    // Daily spending patterns
    const dailySpending = filteredTransactions.reduce((acc, t) => {
      const day = format(new Date(t.date), 'yyyy-MM-dd');
      acc[day] = (acc[day] || 0) + Math.abs(t.amount);
      return acc;
    }, {});

    // Weekly patterns
    const weeklyPatterns = filteredTransactions.reduce((acc, t) => {
      const dayOfWeek = format(new Date(t.date), 'EEEE');
      acc[dayOfWeek] = (acc[dayOfWeek] || 0) + Math.abs(t.amount);
      return acc;
    }, {});

    return {
      categorySpending,
      dailySpending,
      weeklyPatterns,
      totalSpent: Object.values(categorySpending).reduce((sum, val) => sum + val, 0),
      transactionCount: filteredTransactions.length,
      averageTransaction: filteredTransactions.length > 0 ? 
        Object.values(categorySpending).reduce((sum, val) => sum + val, 0) / filteredTransactions.length : 0
    };
  }, [transactions, selectedTimeFrame, selectedCategory]);

  // Generate AI insights
  const generateInsights = useMemo(() => {
    const insights = [];
    const { categorySpending, weeklyPatterns, totalSpent, transactionCount, averageTransaction } = analyzeSpendingPatterns;

    // Top spending category
    const topCategory = Object.entries(categorySpending).sort(([,a], [,b]) => b - a)[0];
    if (topCategory) {
      const [category, amount] = topCategory;
      const percentage = ((amount / totalSpent) * 100).toFixed(1);
      insights.push({
        type: 'info',
        icon: PieChart,
        title: 'Top Spending Category',
        message: `${category} accounts for ${percentage}% of your spending this ${selectedTimeFrame}`,
        detail: `You've spent $${amount.toFixed(2)} on ${category}`,
        priority: 'high'
      });
    }

    // Budget comparison
    budgets.forEach(budget => {
      const spent = categorySpending[budget.category] || 0;
      const percentage = (spent / budget.limit) * 100;
      
      if (percentage > 100) {
        insights.push({
          type: 'warning',
          icon: AlertTriangle,
          title: 'Budget Exceeded',
          message: `You've exceeded your ${budget.category} budget by ${(percentage - 100).toFixed(1)}%`,
          detail: `Spent $${spent.toFixed(2)} of $${budget.limit} budget`,
          priority: 'high'
        });
      } else if (percentage > 80) {
        insights.push({
          type: 'caution',
          icon: Clock,
          title: 'Budget Alert',
          message: `You're approaching your ${budget.category} budget limit`,
          detail: `${percentage.toFixed(1)}% of budget used ($${spent.toFixed(2)} of $${budget.limit})`,
          priority: 'medium'
        });
      }
    });

    // Spending patterns
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const weekends = ['Saturday', 'Sunday'];
    
    const weekdaySpending = weekdays.reduce((sum, day) => sum + (weeklyPatterns[day] || 0), 0);
    const weekendSpending = weekends.reduce((sum, day) => sum + (weeklyPatterns[day] || 0), 0);
    
    if (weekendSpending > weekdaySpending * 0.4) {
      insights.push({
        type: 'info',
        icon: Calendar,
        title: 'Weekend Spending Pattern',
        message: 'You tend to spend more on weekends',
        detail: `Weekend spending: $${weekendSpending.toFixed(2)} vs Weekday: $${weekdaySpending.toFixed(2)}`,
        priority: 'low'
      });
    }

    // Average transaction analysis
    if (averageTransaction > 100) {
      insights.push({
        type: 'info',
        icon: DollarSign,
        title: 'Large Transaction Tendency',
        message: `Your average transaction is $${averageTransaction.toFixed(2)}`,
        detail: 'Consider breaking down large purchases to better track spending',
        priority: 'low'
      });
    }

    // Frequency analysis
    if (transactionCount < 5 && selectedTimeFrame === 'month') {
      insights.push({
        type: 'success',
        icon: CheckCircle,
        title: 'Minimal Transaction Activity',
        message: `Only ${transactionCount} transactions this month`,
        detail: 'Great job keeping spending controlled!',
        priority: 'low'
      });
    }

    return insights.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }, [analyzeSpendingPatterns, budgets, selectedTimeFrame]);

  // Generate savings recommendations
  const generateRecommendations = useMemo(() => {
    const recommendations = [];
    const { categorySpending } = analyzeSpendingPatterns;

    // Find categories with highest spending
    const sortedCategories = Object.entries(categorySpending).sort(([,a], [,b]) => b - a);
    
    if (sortedCategories.length > 0) {
      const [topCategory, topAmount] = sortedCategories[0];
      const potentialSavings = topAmount * 0.15; // Suggest 15% reduction
      
      recommendations.push({
        icon: TrendingDown,
        title: `Reduce ${topCategory} Spending`,
        description: `Consider reducing ${topCategory} expenses by 15%`,
        impact: `Potential monthly savings: $${potentialSavings.toFixed(2)}`,
        difficulty: 'Medium',
        category: topCategory
      });
    }

    // Subscription optimization
    const subscriptionCategories = ['Entertainment', 'Bills', 'Software'];
    subscriptionCategories.forEach(category => {
      const spending = categorySpending[category];
      if (spending && spending > 50) {
        recommendations.push({
          icon: XCircle,
          title: `Review ${category} Subscriptions`,
          description: `Audit your ${category} subscriptions for unused services`,
          impact: `Potential savings: $${(spending * 0.2).toFixed(2)}/month`,
          difficulty: 'Easy',
          category
        });
      }
    });

    // Dining optimization
    const diningSpending = categorySpending['Dining'] || 0;
    if (diningSpending > 200) {
      recommendations.push({
        icon: Lightbulb,
        title: 'Cook More at Home',
        description: 'Reduce dining out frequency by preparing meals at home',
        impact: `Potential savings: $${(diningSpending * 0.3).toFixed(2)}/month`,
        difficulty: 'Medium',
        category: 'Dining'
      });
    }

    // Transportation optimization
    const transportSpending = categorySpending['Transportation'] || 0;
    if (transportSpending > 300) {
      recommendations.push({
        icon: TrendingDown,
        title: 'Optimize Transportation',
        description: 'Consider carpooling, public transport, or fuel-efficient routes',
        impact: `Potential savings: $${(transportSpending * 0.25).toFixed(2)}/month`,
        difficulty: 'Easy',
        category: 'Transportation'
      });
    }

    return recommendations.slice(0, 4); // Top 4 recommendations
  }, [analyzeSpendingPatterns]);

  // Chart data preparation
  const chartData = useMemo(() => {
    const { categorySpending, weeklyPatterns } = analyzeSpendingPatterns;

    const categoryData = Object.entries(categorySpending).map(([category, amount]) => ({
      category,
      amount: amount.toFixed(2),
      percentage: ((amount / Object.values(categorySpending).reduce((a, b) => a + b, 0)) * 100).toFixed(1)
    }));

    const weeklyData = Object.entries(weeklyPatterns).map(([day, amount]) => ({
      day,
      amount: amount.toFixed(2)
    }));

    return { categoryData, weeklyData };
  }, [analyzeSpendingPatterns]);

  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  const categories = [...new Set(transactions.map(t => t.category))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Brain className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            AI Spending Insights
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Intelligent analysis of your financial patterns and personalized recommendations
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Analyze:</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedTimeFrame}
              onChange={(e) => setSelectedTimeFrame(e.target.value)}
              className="input-field"
            >
              <option value="week">Last 7 days</option>
              <option value="month">This month</option>
              <option value="quarter">Last 3 months</option>
              <option value="year">Last year</option>
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              <option value="all">All categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Analyzed</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ${analyzeSpendingPatterns.totalSpent.toFixed(2)}
              </p>
            </div>
            <Zap className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Transactions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {analyzeSpendingPatterns.transactionCount}
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Transaction</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${analyzeSpendingPatterns.averageTransaction.toFixed(2)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Categories</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Object.keys(analyzeSpendingPatterns.categorySpending).length}
              </p>
            </div>
            <PieChart className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card">
        <div className="flex items-center mb-6">
          <Brain className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Smart Insights
          </h2>
        </div>
        
        {generateInsights.length === 0 ? (
          <div className="text-center py-8">
            <Brain className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No insights available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Add more transactions to get personalized insights.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generateInsights.map((insight, index) => {
              const Icon = insight.icon;
              const colorClasses = {
                warning: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
                caution: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
                success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
                info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${colorClasses[insight.type]}`}
                >
                  <div className="flex items-start space-x-3">
                    <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{insight.title}</h3>
                      <p className="text-sm opacity-90 mb-1">{insight.message}</p>
                      <p className="text-xs opacity-75">{insight.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Spending Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Spending by Category
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.categoryData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={60} />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                <Bar dataKey="amount" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Pattern Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Weekly Spending Pattern
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData.weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                <Line type="monotone" dataKey="amount" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Savings Recommendations */}
      <div className="card">
        <div className="flex items-center mb-6">
          <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Personalized Savings Recommendations
          </h2>
        </div>
        
        {generateRecommendations.length === 0 ? (
          <div className="text-center py-8">
            <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No recommendations available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Your spending patterns look optimized!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {generateRecommendations.map((recommendation, index) => {
              const Icon = recommendation.icon;
              const difficultyColors = {
                Easy: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200',
                Medium: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200',
                Hard: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200'
              };

              return (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                      <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {recommendation.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[recommendation.difficulty]}`}>
                          {recommendation.difficulty}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                        {recommendation.description}
                      </p>
                      <div className="flex items-center text-sm">
                        <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          {recommendation.impact}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;
