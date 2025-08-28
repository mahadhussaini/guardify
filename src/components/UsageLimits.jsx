import React from 'react';
import { AlertTriangle, Crown, BarChart3, Receipt, Target } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const UsageLimits = ({ onUpgrade }) => {
  const { isPremium } = useAuth();
  const { transactions, budgets } = useData();

  if (isPremium) return null;

  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
  const monthlyTransactions = transactions.filter(t => {
    if (!t.date) return false;
    const transactionDate = t.date instanceof Date ? t.date : new Date(t.date);
    return transactionDate.toISOString().slice(0, 7) === currentMonth;
  });

  const limits = {
    transactions: 50,
    budgets: 5,
    aiRequests: 10
  };

  const usage = {
    transactions: monthlyTransactions.length,
    budgets: budgets.length,
    aiRequests: 0 // Mock AI usage - would be tracked in real app
  };

  const getUsagePercentage = (used, limit) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'text-red-600 bg-red-100 dark:bg-red-900/20';
    if (percentage >= 75) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
    return 'text-green-600 bg-green-100 dark:bg-green-900/20';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const usageItems = [
    {
      icon: Receipt,
      label: 'Monthly Transactions',
      used: usage.transactions,
      limit: limits.transactions,
      unit: 'transactions'
    },
    {
      icon: Target,
      label: 'Active Budgets',
      used: usage.budgets,
      limit: limits.budgets,
      unit: 'budgets'
    },
    {
      icon: BarChart3,
      label: 'AI Insights',
      used: usage.aiRequests,
      limit: limits.aiRequests,
      unit: 'requests'
    }
  ];

  const isNearLimit = usageItems.some(item => getUsagePercentage(item.used, item.limit) >= 75);

  if (!isNearLimit) return null;

  return (
    <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-orange-900 dark:text-orange-100">
              Free Plan Limits
            </h3>
            <button
              onClick={onUpgrade}
              className="flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded-md text-xs font-medium transition-colors"
            >
              <Crown className="w-3 h-3" />
              <span>Upgrade</span>
            </button>
          </div>

          <div className="space-y-3">
            {usageItems.map((item, index) => {
              const Icon = item.icon;
              const percentage = getUsagePercentage(item.used, item.limit);
              const usageColor = getUsageColor(percentage);
              const progressColor = getProgressBarColor(percentage);

              return (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">{item.label}</span>
                    </div>
                    <span className={`font-medium ${usageColor.split(' ')[0]}`}>
                      {item.used}/{item.limit} {item.unit}
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${progressColor}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  {percentage >= 90 && (
                    <p className="text-xs text-red-600 dark:text-red-400">
                      ⚠️ Limit almost reached
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-orange-200 dark:border-orange-700">
            <p className="text-xs text-orange-800 dark:text-orange-200">
              <strong>Upgrade to Premium</strong> for unlimited transactions, advanced AI insights,
              and priority support. Cancel anytime!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsageLimits;
