import React, { useState } from 'react';
import { 
  Plus, 
  Target, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  Edit,
  Trash2,
  Calendar,
  DollarSign,
  PiggyBank,
  Zap
} from 'lucide-react';

const BudgetPlanner = ({ budgets, onUpdateBudget, onAddBudget }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [formData, setFormData] = useState({
    category: '',
    limit: '',
    spent: 0
  });

  const categories = [
    'Groceries', 'Dining', 'Transportation', 'Entertainment', 'Shopping',
    'Bills', 'Health', 'Education', 'Travel', 'Housing', 'Insurance', 'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const budgetData = {
      category: formData.category,
      limit: parseFloat(formData.limit),
      spent: editingBudget ? editingBudget.spent : 0
    };

    if (editingBudget) {
      onUpdateBudget(budgetData);
    } else {
      onAddBudget(budgetData);
    }

    setFormData({ category: '', limit: '', spent: 0 });
    setShowAddForm(false);
    setEditingBudget(null);
  };

  const startEdit = (budget) => {
    setEditingBudget(budget);
    setFormData({
      category: budget.category,
      limit: budget.limit.toString(),
      spent: budget.spent
    });
    setShowAddForm(true);
  };

  const calculateProgress = (spent, limit) => {
    return Math.min((spent / limit) * 100, 100);
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 90) return 'red';
    if (percentage >= 75) return 'yellow';
    return 'green';
  };

  const getStatusIcon = (percentage) => {
    if (percentage >= 90) return AlertTriangle;
    if (percentage >= 75) return TrendingUp;
    return CheckCircle;
  };

  const totalBudget = budgets.reduce((sum, budget) => sum + budget.limit, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const overallProgress = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  // AI Insights for budget optimization
  const generateBudgetInsights = () => {
    const insights = [];
    
    budgets.forEach(budget => {
      const percentage = (budget.spent / budget.limit) * 100;
      
      if (percentage > 90) {
        insights.push({
          type: 'warning',
          title: `${budget.category} Budget Alert`,
          message: `You've exceeded 90% of your ${budget.category} budget. Consider reducing spending in this category.`,
          suggestion: `Reduce ${budget.category} spending by $${(budget.spent - budget.limit * 0.8).toFixed(2)} to stay within 80% of budget.`
        });
      } else if (percentage < 50) {
        const savings = budget.limit - budget.spent;
        insights.push({
          type: 'success',
          title: `${budget.category} Savings Opportunity`,
          message: `You're under-spending in ${budget.category}. You have $${savings.toFixed(2)} remaining.`,
          suggestion: `Consider reallocating $${(savings * 0.5).toFixed(2)} to categories where you're overspending.`
        });
      }
    });

    if (overallProgress < 70) {
      insights.push({
        type: 'success',
        title: 'Excellent Budget Management',
        message: `You're only using ${overallProgress.toFixed(1)}% of your total budget. Great job!`,
        suggestion: 'Consider increasing your savings rate or investing the surplus.'
      });
    }

    return insights.slice(0, 3); // Show top 3 insights
  };

  const budgetInsights = generateBudgetInsights();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Budget Planner
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Set spending limits and track your progress
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Budget</span>
        </button>
      </div>

      {/* Overall Budget Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${totalBudget.toLocaleString()}
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Spent</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${totalSpent.toLocaleString()}
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining</p>
              <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                ${Math.abs(totalRemaining).toLocaleString()}
              </p>
            </div>
            <PiggyBank className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Progress</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {overallProgress.toFixed(1)}%
              </p>
            </div>
            <div className={`p-2 rounded-lg ${
              overallProgress > 90 ? 'bg-red-100 dark:bg-red-900/20' :
              overallProgress > 75 ? 'bg-yellow-100 dark:bg-yellow-900/20' :
              'bg-green-100 dark:bg-green-900/20'
            }`}>
              <TrendingUp className={`w-6 h-6 ${
                overallProgress > 90 ? 'text-red-600 dark:text-red-400' :
                overallProgress > 75 ? 'text-yellow-600 dark:text-yellow-400' :
                'text-green-600 dark:text-green-400'
              }`} />
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  overallProgress > 90 ? 'bg-red-500' :
                  overallProgress > 75 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${Math.min(overallProgress, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* AI Budget Insights */}
      {budgetInsights.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              AI Budget Insights
            </h2>
          </div>
          <div className="space-y-3">
            {budgetInsights.map((insight, index) => {
              const colorClasses = {
                warning: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800 text-warning-800 dark:text-warning-200',
                success: 'bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-800 text-success-800 dark:text-success-200',
                info: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-200'
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${colorClasses[insight.type]}`}
                >
                  <h3 className="font-medium mb-1">{insight.title}</h3>
                  <p className="text-sm opacity-90 mb-2">{insight.message}</p>
                  <p className="text-xs font-medium opacity-75">💡 {insight.suggestion}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add/Edit Budget Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {editingBudget ? 'Edit Budget' : 'Add Budget'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingBudget(null);
                    setFormData({ category: '', limit: '', spent: 0 });
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="input-field"
                    required
                    disabled={editingBudget !== null}
                  >
                    <option value="">Select category</option>
                    {categories
                      .filter(cat => editingBudget || !budgets.some(b => b.category === cat))
                      .map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Budget Limit
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.limit}
                      onChange={(e) => setFormData(prev => ({ ...prev, limit: e.target.value }))}
                      className="input-field pl-10"
                      required
                    />
                  </div>
                </div>

                {editingBudget && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Current Spending
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        step="0.01"
                        value={formData.spent}
                        className="input-field pl-10 bg-gray-50 dark:bg-gray-700"
                        disabled
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Spending is automatically calculated from your transactions
                    </p>
                  </div>
                )}

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingBudget(null);
                      setFormData({ category: '', limit: '', spent: 0 });
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    {editingBudget ? 'Update Budget' : 'Add Budget'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Budget Categories */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Budget Categories ({budgets.length})
        </h2>
        
        {budgets.length === 0 ? (
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No budgets set
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Start by creating your first budget category to track spending limits.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              Create Your First Budget
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {budgets.map((budget, index) => {
              const progress = calculateProgress(budget.spent, budget.limit);
              const statusColor = getStatusColor(progress);
              const StatusIcon = getStatusIcon(progress);
              const remaining = budget.limit - budget.spent;

              return (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        statusColor === 'red' ? 'bg-red-100 dark:bg-red-900/20' :
                        statusColor === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                        'bg-green-100 dark:bg-green-900/20'
                      }`}>
                        <StatusIcon className={`w-5 h-5 ${
                          statusColor === 'red' ? 'text-red-600 dark:text-red-400' :
                          statusColor === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-green-600 dark:text-green-400'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {budget.category}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          ${budget.spent.toFixed(2)} of ${budget.limit.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => startEdit(budget)}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Progress</span>
                      <span className={`font-medium ${
                        statusColor === 'red' ? 'text-red-600 dark:text-red-400' :
                        statusColor === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {progress.toFixed(1)}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-300 ${
                          statusColor === 'red' ? 'bg-red-500' :
                          statusColor === 'yellow' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Remaining</span>
                      <span className={`font-medium ${remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {remaining >= 0 ? '+' : ''}${remaining.toFixed(2)}
                      </span>
                    </div>

                    {progress > 80 && (
                      <div className={`text-xs p-2 rounded ${
                        progress > 90 ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300' :
                        'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                      }`}>
                        {progress > 90 ? '⚠️ Budget exceeded!' : '⚡ Approaching budget limit'}
                      </div>
                    )}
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

export default BudgetPlanner;
