import React, { useState, useMemo } from 'react';
import {
  Target,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  Zap,
  Award,
  PiggyBank,
  CreditCard,
  Home,
  Car,
  GraduationCap,
  Plane,
  Heart,
  Briefcase,
  Calculator,
  BarChart3,
  PieChart,
  LineChart,
  RefreshCw,
  Settings,
  Star,
  StarOff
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
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  ComposedChart
} from 'recharts';
import { format, differenceInDays, addMonths } from 'date-fns';


const FinancialGoals = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const [showAddGoal, setShowAddGoal] = useState(false);

  // Goal categories and types
  const goalCategories = [
    { id: 'savings', label: 'Savings', icon: PiggyBank, color: '#22c55e', description: 'Emergency fund, vacation, etc.' },
    { id: 'debt', label: 'Debt Payoff', icon: CreditCard, color: '#ef4444', description: 'Credit cards, loans, etc.' },
    { id: 'investment', label: 'Investment', icon: TrendingUp, color: '#8b5cf6', description: 'Stocks, retirement, etc.' },
    { id: 'major_purchase', label: 'Major Purchase', icon: Home, color: '#f59e0b', description: 'Home, car, appliances' },
    { id: 'education', label: 'Education', icon: GraduationCap, color: '#06b6d4', description: 'School, courses, training' },
    { id: 'travel', label: 'Travel', icon: Plane, color: '#ec4899', description: 'Vacations, trips' },
    { id: 'health', label: 'Health', icon: Heart, color: '#84cc16', description: 'Medical, fitness, wellness' },
    { id: 'business', label: 'Business', icon: Briefcase, color: '#64748b', description: 'Startup, side business' }
  ];

  // Sample goals data (in a real app, this would come from an API or database)
  const [goals, setGoals] = useState([
    {
      id: '1',
      name: 'Emergency Fund',
      category: 'savings',
      targetAmount: 10000,
      currentAmount: 6500,
      targetDate: '2024-12-31',
      monthlyContribution: 500,
      priority: 'high',
      description: '6 months of expenses for financial security',
      createdDate: '2023-01-15',
      status: 'in_progress',
      milestones: [
        { amount: 2000, achieved: true, achievedDate: '2023-06-15' },
        { amount: 5000, achieved: true, achievedDate: '2023-09-20' },
        { amount: 7500, achieved: false },
        { amount: 10000, achieved: false }
      ]
    },
    {
      id: '2',
      name: 'Vacation to Europe',
      category: 'travel',
      targetAmount: 5000,
      currentAmount: 1200,
      targetDate: '2024-06-01',
      monthlyContribution: 300,
      priority: 'medium',
      description: 'Summer vacation to Europe with family',
      createdDate: '2023-02-01',
      status: 'in_progress',
      milestones: [
        { amount: 1000, achieved: true, achievedDate: '2023-08-15' },
        { amount: 2500, achieved: false },
        { amount: 4000, achieved: false },
        { amount: 5000, achieved: false }
      ]
    },
    {
      id: '3',
      name: 'Pay off Credit Card',
      category: 'debt',
      targetAmount: 8000,
      currentAmount: 3200,
      targetDate: '2024-10-31',
      monthlyContribution: 400,
      priority: 'high',
      description: 'Eliminate high-interest credit card debt',
      createdDate: '2023-03-10',
      status: 'in_progress',
      milestones: [
        { amount: 2000, achieved: true, achievedDate: '2023-07-20' },
        { amount: 4000, achieved: false },
        { amount: 6000, achieved: false },
        { amount: 8000, achieved: false }
      ]
    },
    {
      id: '4',
      name: 'New Car Down Payment',
      category: 'major_purchase',
      targetAmount: 15000,
      currentAmount: 8500,
      targetDate: '2025-03-01',
      monthlyContribution: 600,
      priority: 'medium',
      description: 'Down payment for a reliable family car',
      createdDate: '2023-04-05',
      status: 'in_progress',
      milestones: [
        { amount: 3000, achieved: true, achievedDate: '2023-08-10' },
        { amount: 7500, achieved: true, achievedDate: '2023-10-15' },
        { amount: 11250, achieved: false },
        { amount: 15000, achieved: false }
      ]
    }
  ]);

  // Calculate goal analytics
  const goalAnalytics = useMemo(() => {
    if (!goals.length) {
      return {
        totalGoals: 0,
        completedGoals: 0,
        inProgressGoals: 0,
        totalTargetAmount: 0,
        totalCurrentAmount: 0,
        overallProgress: 0,
        monthlyContributions: 0,
        projectedCompletion: null,
        riskAssessment: 'unknown'
      };
    }

    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.status === 'completed').length;
    const inProgressGoals = goals.filter(g => g.status === 'in_progress').length;
    const totalTargetAmount = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalCurrentAmount = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const overallProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0;
    const monthlyContributions = goals.reduce((sum, g) => sum + g.monthlyContribution, 0);

    // Calculate projected completion date
    const remainingAmount = totalTargetAmount - totalCurrentAmount;
    const monthsToCompletion = monthlyContributions > 0 ? Math.ceil(remainingAmount / monthlyContributions) : 0;
    const projectedCompletion = monthsToCompletion > 0 ? addMonths(new Date(), monthsToCompletion) : null;

    // Risk assessment
    let riskAssessment = 'low';
    const highPriorityGoals = goals.filter(g => g.priority === 'high' && g.status === 'in_progress');
    const overdueGoals = goals.filter(g => new Date(g.targetDate) < new Date() && g.status === 'in_progress');

    if (overdueGoals.length > 0 || highPriorityGoals.length > 2) {
      riskAssessment = 'high';
    } else if (highPriorityGoals.length > 0) {
      riskAssessment = 'medium';
    }

    return {
      totalGoals,
      completedGoals,
      inProgressGoals,
      totalTargetAmount,
      totalCurrentAmount,
      overallProgress,
      monthlyContributions,
      projectedCompletion,
      riskAssessment
    };
  }, [goals]);

  // Generate goal insights
  const goalInsights = useMemo(() => {
    const insights = [];

    if (goals.length === 0) {
      insights.push({
        type: 'info',
        priority: 'high',
        title: 'Start Setting Goals',
        description: 'Create your first financial goal to begin your journey.',
        action: 'Goals help you stay focused and motivated towards financial success.'
      });
      return insights;
    }

    // Progress insights
    if (goalAnalytics.overallProgress >= 75) {
      insights.push({
        type: 'success',
        priority: 'high',
        title: 'Excellent Progress',
        description: `You're ${goalAnalytics.overallProgress.toFixed(0)}% towards your goals!`,
        action: 'Consider accelerating contributions or setting new goals.'
      });
    } else if (goalAnalytics.overallProgress < 25) {
      insights.push({
        type: 'warning',
        priority: 'medium',
        title: 'Getting Started',
        description: `You've made ${goalAnalytics.overallProgress.toFixed(0)}% progress on your goals.`,
        action: 'Focus on consistent contributions to build momentum.'
      });
    }

    // Overdue goals
    const overdueGoals = goals.filter(g => new Date(g.targetDate) < new Date() && g.status === 'in_progress');
    if (overdueGoals.length > 0) {
      insights.push({
        type: 'warning',
        priority: 'high',
        title: 'Overdue Goals',
        description: `You have ${overdueGoals.length} goal(s) past their target date.`,
        action: 'Review and adjust timelines or increase contributions.'
      });
    }

    // High contribution goals
    const highContributionGoals = goals.filter(g => g.monthlyContribution > 1000);
    if (highContributionGoals.length > 0) {
      insights.push({
        type: 'info',
        priority: 'medium',
        title: 'High Monthly Commitments',
        description: `You have ${highContributionGoals.length} goal(s) with high monthly contributions.`,
        action: 'Ensure these commitments fit within your budget.'
      });
    }

    // Diversification insights
    const categories = [...new Set(goals.map(g => g.category))];
    if (categories.length < 3) {
      insights.push({
        type: 'info',
        priority: 'low',
        title: 'Goal Diversification',
        description: 'Consider adding goals from different categories.',
        action: 'Diversified goals provide balance and motivation.'
      });
    }

    return insights.slice(0, 4);
  }, [goals, goalAnalytics]);

  // Generate goal recommendations
  const goalRecommendations = useMemo(() => {
    const recommendations = [];

    // Emergency fund priority
    const hasEmergencyFund = goals.some(g => g.category === 'savings' && g.name.toLowerCase().includes('emergency'));
    if (!hasEmergencyFund) {
      recommendations.push({
        type: 'safety',
        priority: 'high',
        title: 'Build Emergency Fund',
        description: 'Consider creating an emergency fund as your top priority.',
        action: 'Aim for 3-6 months of expenses in a high-yield savings account.',
        category: 'savings'
      });
    }

    // Debt payoff strategy
    const debtGoals = goals.filter(g => g.category === 'debt');
    if (debtGoals.length === 0) {
      recommendations.push({
        type: 'debt',
        priority: 'high',
        title: 'Address High-Interest Debt',
        description: 'Focus on paying off credit cards and high-interest loans.',
        action: 'Create debt payoff goals to reduce interest costs.',
        category: 'debt'
      });
    }

    // Retirement planning
    const retirementGoals = goals.filter(g => g.category === 'investment' && g.name.toLowerCase().includes('retirement'));
    if (retirementGoals.length === 0) {
      recommendations.push({
        type: 'retirement',
        priority: 'medium',
        title: 'Start Retirement Planning',
        description: 'Begin saving for retirement as early as possible.',
        action: 'Set up automatic contributions to retirement accounts.',
        category: 'investment'
      });
    }

    // Goal prioritization
    const highPriorityGoals = goals.filter(g => g.priority === 'high');
    if (highPriorityGoals.length > 3) {
      recommendations.push({
        type: 'prioritization',
        priority: 'medium',
        title: 'Review Goal Priorities',
        description: 'You have multiple high-priority goals.',
        action: 'Focus on 2-3 high-priority goals to avoid overwhelm.',
        category: 'planning'
      });
    }

    return recommendations.slice(0, 3);
  }, [goals]);











  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const calculateGoalMetrics = (goal) => {
    const progressPercent = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
    const remainingAmount = goal.targetAmount - goal.currentAmount;
    const remainingDays = differenceInDays(new Date(goal.targetDate), new Date());
    const monthsRemaining = Math.max(0, Math.ceil(remainingDays / 30));
    const requiredMonthly = monthsRemaining > 0 ? remainingAmount / monthsRemaining : remainingAmount;
    const onTrack = goal.monthlyContribution >= requiredMonthly * 0.9;

    return {
      progressPercent,
      remainingAmount,
      remainingDays,
      monthsRemaining,
      requiredMonthly,
      onTrack
    };
  };

  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Financial Goals
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track progress and achieve your financial objectives
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowAddGoal(true)}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Goal</span>
          </button>
        </div>
      </div>

      {/* Goal Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Goals</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {goalAnalytics.totalGoals}
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span className="text-green-600 dark:text-green-400 font-medium">
              {goalAnalytics.completedGoals} completed
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-2">
              {goalAnalytics.inProgressGoals} in progress
            </span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Progress</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ${goalAnalytics.totalCurrentAmount.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                of ${goalAnalytics.totalTargetAmount.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${goalAnalytics.overallProgress}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {goalAnalytics.overallProgress.toFixed(1)}% complete
            </p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Contributions</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${goalAnalytics.monthlyContributions.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            Total monthly commitments
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Projected Completion</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {goalAnalytics.projectedCompletion
                  ? format(goalAnalytics.projectedCompletion, 'MMM yyyy')
                  : 'N/A'
                }
              </p>
            </div>
            <Calendar className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            All goals completion date
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: Target },
            { id: 'progress', label: 'Progress', icon: BarChart3 },
            { id: 'milestones', label: 'Milestones', icon: Award },
            { id: 'insights', label: 'Insights', icon: Zap }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Goals List */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Your Goals
              </h2>
            </div>

            {goals.length === 0 ? (
              <div className="text-center py-12">
                <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No Goals Yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Start by creating your first financial goal.
                </p>
                <button
                  onClick={() => setShowAddGoal(true)}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Create Your First Goal
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {goals.map((goal) => {
                  const metrics = calculateGoalMetrics(goal);
                  const categoryInfo = goalCategories.find(c => c.id === goal.category);
                  const Icon = categoryInfo?.icon || Target;

                  return (
                    <div key={goal.id} className="card hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${goal.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
                            {goal.status === 'completed' ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {goal.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {categoryInfo?.label || goal.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <button
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteGoal(goal.id)}
                            className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600 dark:text-gray-400">Progress</span>
                            <span className="font-semibold text-gray-900 dark:text-gray-100">
                              ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-500 ${
                                metrics.progressPercent >= 75 ? 'bg-green-500' :
                                metrics.progressPercent >= 50 ? 'bg-yellow-500' :
                                'bg-primary-500'
                              }`}
                              style={{ width: `${metrics.progressPercent}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            {metrics.progressPercent.toFixed(1)}% complete
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Monthly</p>
                            <p className="font-semibold text-gray-900 dark:text-gray-100">
                              ${goal.monthlyContribution}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Target Date</p>
                            <p className="font-semibold text-gray-900 dark:text-gray-100">
                              {format(new Date(goal.targetDate), 'MMM dd, yyyy')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className={`text-xs px-2 py-1 rounded-full ${
                            goal.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200' :
                            goal.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200' :
                            'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                          }`}>
                            {goal.priority} priority
                          </div>

                          {!metrics.onTrack && goal.status !== 'completed' && (
                            <div className="text-xs text-orange-600 dark:text-orange-400 flex items-center">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Behind schedule
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Progress Tab */}
      {activeTab === 'progress' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Chart */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Goal Progress Overview
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={goals.map(goal => ({
                    name: goal.name.length > 15 ? goal.name.substring(0, 15) + '...' : goal.name,
                    current: goal.currentAmount,
                    target: goal.targetAmount,
                    progress: (goal.currentAmount / goal.targetAmount) * 100
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`$${Number(value).toLocaleString()}`, name]} />
                    <Bar dataKey="current" fill="#22c55e" name="Current Amount" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" fill="#e5e7eb" name="Target Amount" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Goals by Category
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={goalCategories.map(category => {
                        const categoryGoals = goals.filter(g => g.category === category.id);
                        const totalTarget = categoryGoals.reduce((sum, g) => sum + g.targetAmount, 0);
                        const totalCurrent = categoryGoals.reduce((sum, g) => sum + g.currentAmount, 0);
                        return {
                          name: category.label,
                          value: totalCurrent,
                          target: totalTarget,
                          percentage: totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0
                        };
                      }).filter(item => item.value > 0)}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage.toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {goalCategories.map((category, index) => (
                        <Cell key={`cell-${index}`} fill={category.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [`$${Number(value).toLocaleString()}`, name]} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Milestones Tab */}
      {activeTab === 'milestones' && (
        <div className="space-y-6">
          {goals.map((goal) => (
            <div key={goal.id} className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {goal.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Target: ${goal.targetAmount.toLocaleString()} by {format(new Date(goal.targetDate), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    ${goal.currentAmount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {((goal.currentAmount / goal.targetAmount) * 100).toFixed(1)}% complete
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {goal.milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      milestone.achieved
                        ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800'
                        : goal.currentAmount >= milestone.amount
                        ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800'
                        : 'border-gray-200 bg-gray-50 dark:bg-gray-700 dark:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                        Milestone {index + 1}
                      </h4>
                      {milestone.achieved && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                    </div>

                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                      ${milestone.amount.toLocaleString()}
                    </p>

                    {milestone.achieved && milestone.achievedDate && (
                      <p className="text-xs text-green-600 dark:text-green-400">
                        Achieved on {format(new Date(milestone.achievedDate), 'MMM dd, yyyy')}
                      </p>
                    )}

                    {!milestone.achieved && goal.currentAmount < milestone.amount && (
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        ${(milestone.amount - goal.currentAmount).toLocaleString()} remaining
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          {/* AI Insights */}
          {goalInsights.length > 0 && (
            <div className="card">
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  AI Goal Insights
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goalInsights.map((insight, index) => {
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
                          <p className="text-xs font-medium opacity-75">💡 {insight.action}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Goal Recommendations */}
          {goalRecommendations.length > 0 && (
            <div className="card">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  Goal Recommendations
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {goalRecommendations.map((rec, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                        <Target className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          {rec.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {rec.description}
                        </p>
                        <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                          💡 {rec.action}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Add Financial Goal
            </h2>
            {/* Add goal form would go here */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Goal Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Emergency Fund"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select className="input-field">
                  {goalCategories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Target Amount
                </label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="10000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Monthly Contribution
                </label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Target Date
                </label>
                <input
                  type="date"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </label>
                <select className="input-field">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  className="input-field"
                  rows={3}
                  placeholder="Describe your goal..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddGoal(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Add goal logic
                  setShowAddGoal(false);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                Create Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialGoals;