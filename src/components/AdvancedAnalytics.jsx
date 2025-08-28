import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  PieChart,
  Target,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Share,
  Settings,
  Zap,
  Activity,
  Eye,
  Clock,
  Award,
  Thermometer,
  Layers,
  Sparkles,
  RefreshCw,
  ArrowUp,
  Lightbulb,
  PiggyBank
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ComposedChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ReferenceLine
} from 'recharts';
import { format } from 'date-fns';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const AdvancedAnalytics = () => {
  const { transactions } = useData();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('6months');
  const [isLoading] = useState(false);


  // Enhanced trend calculation
  const calculateTrends = (data) => {
    if (data.length < 2) return { income: 0, expenses: 0, savings: 0, volatility: 0 };

    const firstHalf = data.slice(0, Math.floor(data.length / 2));
    const secondHalf = data.slice(Math.floor(data.length / 2));

    const avgIncome1 = firstHalf.reduce((sum, m) => sum + m.income, 0) / firstHalf.length;
    const avgIncome2 = secondHalf.reduce((sum, m) => sum + m.income, 0) / secondHalf.length;

    const avgExpenses1 = firstHalf.reduce((sum, m) => sum + m.expenses, 0) / firstHalf.length;
    const avgExpenses2 = secondHalf.reduce((sum, m) => sum + m.expenses, 0) / secondHalf.length;

    const avgSavings1 = firstHalf.reduce((sum, m) => sum + m.netIncome, 0) / firstHalf.length;
    const avgSavings2 = secondHalf.reduce((sum, m) => sum + m.netIncome, 0) / secondHalf.length;

    // Calculate volatility (coefficient of variation)
    const avgMonthlyIncome = data.reduce((sum, m) => sum + m.income, 0) / data.length;
    const incomeVariation = data.length > 1 ?
      Math.sqrt(data.reduce((sum, m) => sum + Math.pow(m.income - avgMonthlyIncome, 2), 0) / data.length) / avgMonthlyIncome : 0;

    return {
      income: avgIncome1 > 0 ? ((avgIncome2 - avgIncome1) / avgIncome1) * 100 : 0,
      expenses: avgExpenses1 > 0 ? ((avgExpenses2 - avgExpenses1) / avgExpenses1) * 100 : 0,
      savings: avgSavings1 !== 0 ? ((avgSavings2 - avgSavings1) / Math.abs(avgSavings1)) * 100 : 0,
      volatility: incomeVariation * 100
    };
  };

  // Enhanced insights generation
  const generateInsights = (data, trends) => {
    const insights = [];

    // Financial health insights
    const avgSavingsRate = data.reduce((sum, m) => sum + m.savingsRate, 0) / data.length;
    const avgMonthlyIncome = data.reduce((sum, m) => sum + m.income, 0) / data.length;
    const avgMonthlyExpenses = data.reduce((sum, m) => sum + m.expenses, 0) / data.length;
    const financialHealthScore = calculateFinancialHealthScore(avgSavingsRate, avgMonthlyIncome, avgMonthlyExpenses, data.length);

    if (financialHealthScore >= 80) {
      insights.push({
        type: 'success',
        priority: 'high',
        title: 'Excellent Financial Health',
        description: `Your financial health score is ${financialHealthScore.toFixed(0)}/100 - you're doing great!`,
        impact: 'positive',
        category: 'health'
      });
    } else if (financialHealthScore >= 60) {
      insights.push({
        type: 'info',
        priority: 'medium',
        title: 'Good Financial Health',
        description: `Your financial health score is ${financialHealthScore.toFixed(0)}/100 - room for improvement.`,
        impact: 'neutral',
        category: 'health'
      });
    } else {
      insights.push({
        type: 'warning',
        priority: 'high',
        title: 'Financial Health Needs Attention',
        description: `Your financial health score is ${financialHealthScore.toFixed(0)}/100 - focus on key areas.`,
        impact: 'negative',
        category: 'health'
      });
    }

    // Trend insights
    if (Math.abs(trends.expenses) > 15) {
      insights.push({
        type: trends.expenses > 0 ? 'warning' : 'success',
        priority: 'high',
        title: trends.expenses > 0 ? 'Rising Expenses' : 'Expense Reduction',
        description: `Expenses ${trends.expenses > 0 ? 'increased' : 'decreased'} by ${Math.abs(trends.expenses).toFixed(1)}%`,
        impact: trends.expenses > 0 ? 'negative' : 'positive',
        category: 'trends'
      });
    }

    if (Math.abs(trends.savings) > 20) {
      insights.push({
        type: trends.savings > 0 ? 'success' : 'warning',
        priority: 'high',
        title: trends.savings > 0 ? 'Savings Improvement' : 'Savings Decline',
        description: `Savings ${trends.savings > 0 ? 'improved' : 'declined'} by ${Math.abs(trends.savings).toFixed(1)}%`,
        impact: trends.savings > 0 ? 'positive' : 'negative',
        category: 'savings'
      });
    }

    // Seasonal insights
    const currentMonth = new Date().getMonth();
    if (currentMonth >= 10 || currentMonth <= 1) { // Holiday season
      insights.push({
        type: 'info',
        priority: 'medium',
        title: 'Holiday Spending Season',
        description: 'Monitor spending during the holiday season to stay on track.',
        impact: 'neutral',
        category: 'seasonal'
      });
    }

    return insights.slice(0, 6);
  };

  // Enhanced predictions
  const generatePredictions = (data) => {
    if (data.length < 3) return null;

    const recentMonths = data.slice(-3);
    const avgIncome = recentMonths.reduce((sum, m) => sum + m.income, 0) / recentMonths.length;
    const avgExpenses = recentMonths.reduce((sum, m) => sum + m.expenses, 0) / recentMonths.length;
    const avgSavings = recentMonths.reduce((sum, m) => sum + m.netIncome, 0) / recentMonths.length;

    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    return {
      month: format(nextMonth, 'MMM yyyy'),
      predictedIncome: avgIncome,
      predictedExpenses: avgExpenses,
      predictedSavings: avgSavings,
      confidence: '78%',
      range: {
        income: { min: avgIncome * 0.9, max: avgIncome * 1.1 },
        expenses: { min: avgExpenses * 0.85, max: avgExpenses * 1.15 },
        savings: { min: avgSavings * 0.8, max: avgSavings * 1.2 }
      }
    };
  };

  // Enhanced category analysis
  const analyzeCategories = (data) => {
    const allCategories = {};

    data.forEach(month => {
      Object.entries(month.categories || {}).forEach(([category, amount]) => {
        if (!allCategories[category]) {
          allCategories[category] = [];
        }
        allCategories[category].push({ month: month.monthName, amount });
      });
    });

    return Object.entries(allCategories).map(([category, data]) => ({
      category,
      data,
      total: data.reduce((sum, d) => sum + d.amount, 0),
      avgMonthly: data.reduce((sum, d) => sum + d.amount, 0) / data.length,
      trend: data.length > 1 ?
        ((data[data.length - 1].amount - data[0].amount) / data[0].amount) * 100 : 0,
      percentage: 0, // Will be calculated later
      growth: data.length > 1 ? (data[data.length - 1].amount - data[0].amount) / data[0].amount * 100 : 0
    })).sort((a, b) => b.total - a.total);
  };

  // Analyze spending patterns
  const analyzeSpendingPatterns = (transactions) => {
    const byDayOfWeek = {};
    const byTimeOfDay = {};
    const seasonalTrends = {};

    transactions.forEach(t => {
      if (t.type === 'expense') {
        const date = new Date(t.date);
        const dayOfWeek = format(date, 'EEEE');
        const hour = date.getHours();
        const month = format(date, 'MMM');

        byDayOfWeek[dayOfWeek] = (byDayOfWeek[dayOfWeek] || 0) + Math.abs(parseFloat(t.amount || 0));
        byTimeOfDay[hour] = (byTimeOfDay[hour] || 0) + Math.abs(parseFloat(t.amount || 0));
        seasonalTrends[month] = (seasonalTrends[month] || 0) + Math.abs(parseFloat(t.amount || 0));
      }
    });

    return { byDayOfWeek, byTimeOfDay, seasonalTrends };
  };

  // Detect anomalies
  const detectAnomalies = (monthlyData, transactions) => {
    const anomalies = [];
    const avgMonthlyExpense = monthlyData.reduce((sum, m) => sum + m.expenses, 0) / monthlyData.length;

    monthlyData.forEach(month => {
      if (month.expenses > avgMonthlyExpense * 1.5) {
        anomalies.push({
          type: 'high_expense',
          month: month.monthName,
          amount: month.expenses,
          deviation: ((month.expenses - avgMonthlyExpense) / avgMonthlyExpense * 100).toFixed(1)
        });
      }
    });

    // Detect unusual transaction sizes
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const avgTransactionSize = expenseTransactions.length > 0 ?
      expenseTransactions.reduce((sum, t) => sum + Math.abs(parseFloat(t.amount || 0)), 0) / expenseTransactions.length : 0;

    transactions.forEach(t => {
      if (t.type === 'expense' && Math.abs(parseFloat(t.amount || 0)) > avgTransactionSize * 3) {
        anomalies.push({
          type: 'large_transaction',
          amount: Math.abs(parseFloat(t.amount || 0)),
          date: t.date,
          category: t.category
        });
      }
    });

    return anomalies.slice(0, 5);
  };

  // Generate recommendations
  const generateRecommendations = (monthlyData, categoryAnalysis, trends) => {
    const recommendations = [];

    const avgSavingsRate = monthlyData.reduce((sum, m) => sum + m.savingsRate, 0) / monthlyData.length;

    // Savings recommendations
    if (avgSavingsRate < 15) {
      recommendations.push({
        type: 'savings',
        priority: 'high',
        title: 'Boost Your Savings Rate',
        description: `Your current savings rate is ${avgSavingsRate.toFixed(1)}%. Aim for at least 20%.`,
        action: 'Set up automatic transfers to savings or reduce discretionary spending by 10-15%.',
        impact: 'high'
      });
    }

    // Expense optimization
    const topCategory = categoryAnalysis[0];
    if (topCategory && topCategory.percentage > 30) {
      recommendations.push({
        type: 'optimization',
        priority: 'medium',
        title: `Optimize ${topCategory.category} Spending`,
        description: `${topCategory.category} represents ${topCategory.percentage.toFixed(1)}% of your expenses.`,
        action: `Review and potentially reduce ${topCategory.category} spending or find more cost-effective alternatives.`,
        impact: 'medium'
      });
    }

    // Trend-based recommendations
    if (trends.expenses > 10) {
      recommendations.push({
        type: 'budget',
        priority: 'high',
        title: 'Create or Review Budget',
        description: 'Your expenses are trending upward. Consider implementing a budget.',
        action: 'Set spending limits for major categories and track progress weekly.',
        impact: 'high'
      });
    }

    return recommendations.slice(0, 4);
  };

  // Calculate financial health score
  const calculateFinancialHealthScore = (savingsRate, avgIncome, avgExpenses, dataPoints) => {
    let score = 0;

    // Savings rate (40% weight)
    if (savingsRate >= 20) score += 40;
    else if (savingsRate >= 15) score += 30;
    else if (savingsRate >= 10) score += 20;
    else if (savingsRate >= 5) score += 10;

    // Expense management (30% weight)
    const expenseRatio = avgExpenses / avgIncome;
    if (expenseRatio <= 0.7) score += 30;
    else if (expenseRatio <= 0.8) score += 25;
    else if (expenseRatio <= 0.9) score += 20;
    else if (expenseRatio <= 1.0) score += 15;
    else score += 5;

    // Data consistency (20% weight)
    if (dataPoints >= 12) score += 20;
    else if (dataPoints >= 6) score += 15;
    else if (dataPoints >= 3) score += 10;
    else score += 5;

    // Income stability (10% weight)
    // This would require more complex analysis of income patterns
    score += 10;

    return Math.min(100, Math.max(0, score));
  };

  // Enhanced analytics calculations
  const analytics = useMemo(() => {
    if (isLoading) return null;

    try {
      // Handle empty or invalid data
      if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
        return {
          summary: {
            totalIncome: 0,
            totalExpenses: 0,
            netSavings: 0,
            savingsRate: 0,
            avgMonthlyIncome: 0,
            avgMonthlyExpenses: 0,
            financialHealthScore: 0,
            transactionCount: 0
          },
          monthlyData: [],
          trends: { income: 0, expenses: 0, savings: 0 },
          insights: [],
          predictions: null,
          categoryAnalysis: [],
          spendingPatterns: {
            byDayOfWeek: {},
            byTimeOfDay: {},
            seasonalTrends: {}
          },
          anomalies: [],
          recommendations: []
        };
      }

      const validTransactions = transactions.filter(t =>
        t && typeof t === 'object' && t.date && t.amount && (t.type === 'income' || t.type === 'expense')
      );

      if (validTransactions.length === 0) {
        return {
          summary: {
            totalIncome: 0,
            totalExpenses: 0,
            netSavings: 0,
            savingsRate: 0,
            avgMonthlyIncome: 0,
            avgMonthlyExpenses: 0,
            financialHealthScore: 0,
            transactionCount: 0
          },
          monthlyData: [],
          trends: { income: 0, expenses: 0, savings: 0 },
          insights: [],
          predictions: null,
          categoryAnalysis: [],
          spendingPatterns: {
            byDayOfWeek: {},
            byTimeOfDay: {},
            seasonalTrends: {}
          },
          anomalies: [],
          recommendations: []
        };
      }

      const now = new Date();
      const months = timeRange === '3months' ? 3 : timeRange === '6months' ? 6 : timeRange === '12months' ? 12 : 3;
      const dateRange = [];
      for (let i = months - 1; i >= 0; i--) {
        dateRange.push(new Date(now.getFullYear(), now.getMonth() - i, 1));
      }

      // Process monthly data
      const monthlyData = dateRange.map(month => {
        const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
        const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
        const monthTransactions = validTransactions.filter(t => {
          const transactionDate = new Date(t.date);
          return transactionDate >= monthStart && transactionDate <= monthEnd;
        });

        const income = monthTransactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

        const expenses = Math.abs(monthTransactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0));

        const categoryBreakdown = monthTransactions
          .filter(t => t.type === 'expense')
          .reduce((acc, t) => {
            const category = t.category || 'Other';
            acc[category] = (acc[category] || 0) + Math.abs(parseFloat(t.amount || 0));
            return acc;
          }, {});

        return {
          month: format(month, 'yyyy-MM'),
          monthName: format(month, 'MMM yyyy'),
          income,
          expenses,
          netIncome: income - expenses,
          savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
          transactionCount: monthTransactions.length,
          categories: categoryBreakdown,
          avgTransactionSize: monthTransactions.length > 0 ? expenses / monthTransactions.length : 0
        };
      });

      // Calculate comprehensive summary
      const totalIncome = monthlyData.reduce((sum, m) => sum + m.income, 0);
      const totalExpenses = monthlyData.reduce((sum, m) => sum + m.expenses, 0);
      const netSavings = totalIncome - totalExpenses;
      const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

      const avgMonthlyIncome = monthlyData.length > 0 ? totalIncome / monthlyData.length : 0;
      const avgMonthlyExpenses = monthlyData.length > 0 ? totalExpenses / monthlyData.length : 0;
      const transactionCount = monthlyData.reduce((sum, m) => sum + m.transactionCount, 0);

      // Calculate financial health score (0-100)
      const financialHealthScore = Math.min(100, Math.max(0,
        (savingsRate >= 20 ? 30 : savingsRate >= 10 ? 20 : savingsRate >= 0 ? 10 : 0) +
        (totalIncome > totalExpenses ? 25 : totalIncome * 0.8 > totalExpenses ? 15 : 0) +
        (monthlyData.length >= 3 ? 15 : monthlyData.length >= 1 ? 10 : 0) +
        (transactionCount >= 50 ? 15 : transactionCount >= 25 ? 10 : 5) +
        (avgMonthlyIncome > 0 ? 15 : 0)
      ));

      // Calculate trends
      const trends = calculateTrends(monthlyData);

      // Generate insights
      const insights = generateInsights(monthlyData, trends);

      // Generate predictions
      const predictions = generatePredictions(monthlyData);

      // Analyze categories
      const categoryAnalysis = analyzeCategories(monthlyData);

      // Analyze spending patterns
      const spendingPatterns = analyzeSpendingPatterns(validTransactions);

      // Detect anomalies
      const anomalies = detectAnomalies(monthlyData, validTransactions);

      // Generate recommendations
      const recommendations = generateRecommendations(monthlyData, categoryAnalysis, trends);

      return {
        summary: {
          totalIncome,
          totalExpenses,
          netSavings,
          savingsRate,
          avgMonthlyIncome,
          avgMonthlyExpenses,
          financialHealthScore,
          transactionCount
        },
        monthlyData,
        trends,
        insights,
        predictions,
        categoryAnalysis,
        spendingPatterns,
        anomalies,
        recommendations
      };

    } catch (error) {
      console.error('Analytics calculation error:', error);
      return null;
    }
  }, [transactions, timeRange, isLoading]);

  const exportAnalytics = () => {
    const exportData = {
      summary: analytics?.summary || {},
      monthlyData: analytics?.monthlyData || [],
      trends: analytics?.trends || {},
      insights: analytics?.insights || [],
      predictions: analytics?.predictions || null,
      categoryAnalysis: analytics?.categoryAnalysis || [],
      spendingPatterns: analytics?.spendingPatterns || {},
      anomalies: analytics?.anomalies || [],
      recommendations: analytics?.recommendations || [],
      exportDate: new Date().toISOString(),
      user: user?.name,
      timeRange,
      version: '3.0.0'
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desaign-advanced-analytics-${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };



  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

  if (!analytics) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            {isLoading ? 'Analyzing your financial data...' : 'No data available for analysis.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <BarChart3 className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Advanced Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Deep financial insights and predictive analysis
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field"
          >
            <option value="6months">Last 6 Months</option>
            <option value="12months">Last 12 Months</option>
            <option value="3months">Last 3 Months</option>
          </select>

          <button
            onClick={exportAnalytics}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${analytics.summary.totalIncome.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${analytics.summary.totalExpenses.toLocaleString()}
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Savings</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ${(analytics.summary.totalIncome - analytics.summary.totalExpenses).toLocaleString()}
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Savings Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {analytics.summary.savingsRate.toFixed(1)}%
              </p>
            </div>
            <PieChart className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {analytics.insights && analytics.insights.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              AI-Powered Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analytics.insights.slice(0, 4).map((insight, index) => {
              const colorClasses = {
                success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
                warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
                info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${colorClasses[insight.type]}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{insight.title}</h3>
                      <p className="text-sm opacity-90 mb-2">{insight.description}</p>
                      <p className="text-xs font-medium opacity-75">💡 {insight.category}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};

export default AdvancedAnalytics;
