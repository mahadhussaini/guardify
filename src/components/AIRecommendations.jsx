import React, { useState, useMemo } from 'react';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Target,
  Lightbulb,
  DollarSign,
  Calendar,
  PiggyBank,
  CreditCard,
  Home,
  Car,
  Zap,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const AIRecommendations = () => {
  const { transactions, budgets } = useData();
  const { isPremium } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [appliedRecommendations, setAppliedRecommendations] = useState([]);

  // Advanced AI analysis
  const aiAnalysis = useMemo(() => {
    const thirtyDaysAgo = subDays(new Date(), 30);

    const recentTransactions = transactions.filter(t =>
      new Date(t.date) >= thirtyDaysAgo
    );

    // Spending pattern analysis
    const spendingPatterns = recentTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        const dayOfWeek = format(new Date(t.date), 'EEEE');

        if (!acc.byDay[dayOfWeek]) acc.byDay[dayOfWeek] = [];
        if (!acc.byCategory[t.category]) acc.byCategory[t.category] = [];

        acc.byDay[dayOfWeek].push(t);
        acc.byCategory[t.category].push(t);

        return acc;
      }, { byDay: {}, byHour: {}, byCategory: {} });

    // Calculate averages
    const avgDailySpending = Object.values(spendingPatterns.byDay)
      .map(day => day.reduce((sum, t) => sum + Math.abs(t.amount), 0))
      .reduce((a, b) => a + b, 0) / Object.keys(spendingPatterns.byDay).length;

    // Budget analysis
    const budgetAnalysis = budgets.map(budget => {
      const categoryTransactions = recentTransactions.filter(t =>
        t.category === budget.category && t.type === 'expense'
      );
      const spentThisMonth = categoryTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      const utilization = (spentThisMonth / budget.limit) * 100;
      const remaining = budget.limit - spentThisMonth;
      const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
      const dailyBudget = budget.limit / daysInMonth;
      const daysRemaining = daysInMonth - new Date().getDate();
      const projectedSpending = spentThisMonth + (dailyBudget * daysRemaining);

      return {
        ...budget,
        spentThisMonth,
        utilization,
        remaining,
        projectedSpending,
        status: projectedSpending > budget.limit ? 'over' : projectedSpending > budget.limit * 0.9 ? 'warning' : 'good'
      };
    });

    // Income vs expenses analysis
    const thisMonth = {
      start: startOfMonth(new Date()),
      end: endOfMonth(new Date())
    };

    const monthlyIncome = transactions
      .filter(t => t.type === 'income' &&
        new Date(t.date) >= thisMonth.start &&
        new Date(t.date) <= thisMonth.end
      )
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyExpenses = Math.abs(transactions
      .filter(t => t.type === 'expense' &&
        new Date(t.date) >= thisMonth.start &&
        new Date(t.date) <= thisMonth.end
      )
      .reduce((sum, t) => sum + t.amount, 0));

    return {
      spendingPatterns,
      avgDailySpending,
      budgetAnalysis,
      monthlyIncome,
      monthlyExpenses,
      savingsRate: monthlyIncome > 0 ? ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100 : 0
    };
  }, [transactions, budgets]);

  // Generate AI recommendations
  const recommendations = useMemo(() => {
    const recs = [];

    // Budget-based recommendations
    aiAnalysis.budgetAnalysis.forEach(budget => {
      if (budget.status === 'over') {
        recs.push({
          id: `budget-over-${budget.category}`,
          type: 'budget',
          priority: 'high',
          title: `Reduce ${budget.category} Spending`,
          description: `You're projected to exceed your ${budget.category} budget by ${((budget.projectedSpending - budget.limit) / budget.limit * 100).toFixed(1)}% this month.`,
          action: `Consider reducing daily ${budget.category} spending by $${((budget.projectedSpending - budget.limit) / budget.remaining).toFixed(2)} to stay within budget.`,
          icon: AlertTriangle,
          color: 'red',
          category: 'budget'
        });
      } else if (budget.status === 'warning') {
        recs.push({
          id: `budget-warning-${budget.category}`,
          type: 'budget',
          priority: 'medium',
          title: `${budget.category} Budget Alert`,
          description: `You're approaching your ${budget.category} budget limit (${budget.utilization.toFixed(1)}% used).`,
          action: `Monitor your ${budget.category} spending closely for the rest of the month.`,
          icon: TrendingUp,
          color: 'yellow',
          category: 'budget'
        });
      }
    });

    // Spending pattern recommendations
    const highestSpendingDay = Object.entries(aiAnalysis.spendingPatterns.byDay)
      .sort(([,a], [,b]) => b.reduce((sum, t) => sum + Math.abs(t.amount), 0) - a.reduce((sum, t) => sum + Math.abs(t.amount), 0))[0];

    if (highestSpendingDay) {
      const [day, transactions] = highestSpendingDay;
      const dailyAmount = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      if (dailyAmount > aiAnalysis.avgDailySpending * 1.5) {
        recs.push({
          id: 'spending-pattern-high-day',
          type: 'spending',
          priority: 'medium',
          title: `${day} Spending Pattern`,
          description: `${day}s are your highest spending days with an average of $${(dailyAmount / transactions.length).toFixed(2)} per transaction.`,
          action: `Consider meal prepping or planning ${day} purchases in advance to reduce impulse spending.`,
          icon: Calendar,
          color: 'blue',
          category: 'spending'
        });
      }
    }

    // Savings recommendations
    if (aiAnalysis.savingsRate < 15) {
      recs.push({
        id: 'savings-rate-low',
        type: 'savings',
        priority: 'high',
        title: 'Increase Your Savings Rate',
        description: `Your current savings rate is ${aiAnalysis.savingsRate.toFixed(1)}%, below the recommended 20%.`,
        action: `Consider automating transfers to savings or reducing discretionary spending by 5-10%.`,
        icon: PiggyBank,
        color: 'green',
        category: 'savings'
      });
    }

    // Category-specific recommendations
    const diningSpending = transactions
      .filter(t => t.category === 'Dining' && t.type === 'expense' && new Date(t.date) >= subDays(new Date(), 30))
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    if (diningSpending > 300) {
      recs.push({
        id: 'dining-optimization',
        type: 'optimization',
        priority: 'medium',
        title: 'Optimize Dining Expenses',
        description: `You've spent $${diningSpending.toFixed(2)} on dining this month.`,
        action: `Try cooking at home 2-3 times per week and look for restaurant deals or happy hours.`,
        icon: Target,
        color: 'purple',
        category: 'optimization'
      });
    }

    // Subscription detection
    const recurringExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        const key = `${t.category}-${Math.abs(t.amount)}`;
        if (!acc[key]) acc[key] = [];
        acc[key].push(t);
        return acc;
      }, {});

    Object.entries(recurringExpenses).forEach(([key, trans]) => {
      if (trans.length >= 3) {
        const amounts = trans.map(t => Math.abs(t.amount));
        const avgAmount = amounts.reduce((a, b) => a + b, 0) / amounts.length;
        const [category] = key.split('-');

        recs.push({
          id: `recurring-${key}`,
          type: 'subscription',
          priority: 'low',
          title: `Possible Recurring ${category}`,
          description: `Detected ${trans.length} similar ${category} transactions averaging $${avgAmount.toFixed(2)}.`,
          action: `Review if this is a subscription or recurring expense you can optimize or eliminate.`,
          icon: CreditCard,
          color: 'gray',
          category: 'subscription'
        });
      }
    });

    // Seasonal recommendations
    const currentMonth = new Date().getMonth();
    if (currentMonth === 11 || currentMonth === 0) { // December or January
      recs.push({
        id: 'holiday-planning',
        type: 'seasonal',
        priority: 'medium',
        title: 'Holiday Budget Planning',
        description: 'Holiday season is approaching with increased spending opportunities.',
        action: `Set a holiday budget of $${(aiAnalysis.monthlyExpenses * 0.3).toFixed(2)} and track gift purchases separately.`,
        icon: Calendar,
        color: 'orange',
        category: 'seasonal'
      });
    }

    // Sort by priority
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return recs.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  }, [aiAnalysis, transactions]);

  const handleApplyRecommendation = (recommendationId, action) => {
    setAppliedRecommendations(prev => [...prev, recommendationId]);

    // Handle specific actions
    if (action === 'create_budget' && recommendationId.includes('budget-over')) {
      // Budget creation logic would go here
      const category = recommendationId.split('-')[2];
      console.log(`Creating budget for category: ${category}`);
    }
  };

  const filteredRecommendations = recommendations.filter(rec =>
    selectedCategory === 'all' || rec.category === selectedCategory
  );

  const categories = ['all', ...Array.from(new Set(recommendations.map(r => r.category)))];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'low': return 'bg-blue-100 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      default: return 'bg-gray-100 dark:bg-gray-900/20 border-gray-200 dark:border-gray-700';
    }
  };

  const getPriorityTextColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-800 dark:text-red-200';
      case 'medium': return 'text-yellow-800 dark:text-yellow-200';
      case 'low': return 'text-blue-800 dark:text-blue-200';
      default: return 'text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Brain className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            AI Recommendations
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Personalized financial insights powered by advanced AI analysis
          </p>
        </div>

        {!isPremium && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Upgrade to Premium for Advanced AI Insights
          </div>
        )}
      </div>

      {/* AI Insights Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Savings Rate</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {aiAnalysis.savingsRate.toFixed(1)}%
              </p>
            </div>
            <PiggyBank className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Budget Alerts</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {aiAnalysis.budgetAnalysis.filter(b => b.status === 'warning' || b.status === 'over').length}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Recommendations</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {recommendations.length}
              </p>
            </div>
            <Lightbulb className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Applied</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {appliedRecommendations.length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Personalized Recommendations ({filteredRecommendations.length})
          </h2>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Recommendations List */}
      {filteredRecommendations.length === 0 ? (
        <div className="card">
          <div className="text-center py-12">
            <Sparkles className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No recommendations available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Add more transaction data for personalized AI insights and recommendations.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRecommendations.map((rec) => {
            const Icon = rec.icon;
            const isApplied = appliedRecommendations.includes(rec.id);

            return (
              <div
                key={rec.id}
                className={`card border-l-4 ${
                  rec.priority === 'high' ? 'border-l-red-500' :
                  rec.priority === 'medium' ? 'border-l-yellow-500' :
                  'border-l-blue-500'
                } ${isApplied ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${getPriorityColor(rec.priority)}`}>
                    <Icon className={`w-6 h-6 ${getPriorityTextColor(rec.priority)}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {rec.title}
                        </h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rec.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200' :
                          rec.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200' :
                          'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                        }`}>
                          {rec.priority}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rec.category === 'budget' ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200' :
                          rec.category === 'savings' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200' :
                          rec.category === 'spending' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200' :
                          'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200'
                        }`}>
                          {rec.category}
                        </span>
                      </div>

                      {isApplied ? (
                        <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                          <CheckCircle className="w-5 h-5" />
                          <span className="text-sm font-medium">Applied</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleApplyRecommendation(rec.id, 'apply')}
                          className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                        >
                          <span>Apply</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {rec.description}
                    </p>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 border-l-4 border-primary-500">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-primary-800 dark:text-primary-200">
                          <strong>AI Suggestion:</strong> {rec.action}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* AI Analysis Insights */}
      <div className="card">
        <div className="flex items-center mb-4">
          <Zap className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            AI Analysis Summary
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Spending Patterns
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Average Daily Spending</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  ${aiAnalysis.avgDailySpending.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Highest Spending Day</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {Object.entries(aiAnalysis.spendingPatterns.byDay)
                    .sort(([,a], [,b]) => b.length - a.length)[0]?.[0] || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Budget Categories</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {budgets.length} active
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Financial Health Score
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Savings Rate</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        aiAnalysis.savingsRate >= 20 ? 'bg-green-500' :
                        aiAnalysis.savingsRate >= 10 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(aiAnalysis.savingsRate * 5, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-12">
                    {aiAnalysis.savingsRate.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Target: 20%</span>
                  <span>Industry Avg: 15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;
