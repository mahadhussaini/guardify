import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Wallet, Target, TrendingUp, Brain, Sparkles, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const Onboarding = ({ onComplete, onSkip }) => {
  const { user } = useAuth();
  const { addTransaction, addBudget } = useData();
  const [currentStep, setCurrentStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState({
    monthlyIncome: '',
    mainCategories: [],
    goals: [],
    preferences: {
      notifications: true,
      aiInsights: false // Free users get limited AI
    }
  });

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to Guardify!',
      subtitle: 'Let\'s set up your financial profile in just a few steps',
      icon: Sparkles,
      content: (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Welcome to Guardify, {user?.name}!
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              We'll help you set up your financial tracking in just 3 quick steps.
              This will take less than 2 minutes.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <Wallet className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-primary-900 dark:text-primary-100">Income</p>
            </div>
            <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <Target className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-primary-900 dark:text-primary-100">Budgets</p>
            </div>
            <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-primary-900 dark:text-primary-100">Goals</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'income',
      title: 'Monthly Income',
      subtitle: 'Let\'s start with your regular income sources',
      icon: Wallet,
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What's your average monthly income?
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                $
              </span>
              <input
                type="number"
                value={onboardingData.monthlyIncome}
                onChange={(e) => setOnboardingData(prev => ({
                  ...prev,
                  monthlyIncome: e.target.value
                }))}
                placeholder="5000"
                className="input-field pl-8"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Include salary, freelance work, investments, etc.
            </p>
          </div>

          {onboardingData.monthlyIncome && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-sm text-green-800 dark:text-green-200">
                  Great! We'll use this to create personalized budget recommendations.
                </span>
              </div>
            </div>
          )}
        </div>
      )
    },
    {
      id: 'categories',
      title: 'Expense Categories',
      subtitle: 'Select the categories that apply to your spending',
      icon: Target,
      content: (
        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Choose the categories where you typically spend money. We'll set up basic budgets for these.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                'Groceries', 'Dining', 'Transportation', 'Entertainment',
                'Shopping', 'Bills', 'Health', 'Education', 'Travel', 'Other'
              ].map((category) => (
                <label
                  key={category}
                  className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    onboardingData.mainCategories.includes(category)
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={onboardingData.mainCategories.includes(category)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setOnboardingData(prev => ({
                          ...prev,
                          mainCategories: [...prev.mainCategories, category]
                        }));
                      } else {
                        setOnboardingData(prev => ({
                          ...prev,
                          mainCategories: prev.mainCategories.filter(c => c !== category)
                        }));
                      }
                    }}
                    className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {onboardingData.mainCategories.length > 0 && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Selected {onboardingData.mainCategories.length} categories.
                We'll create budget suggestions based on your income.
              </p>
            </div>
          )}
        </div>
      )
    },
    {
      id: 'goals',
      title: 'Financial Goals',
      subtitle: 'What would you like to achieve?',
      icon: TrendingUp,
      content: (
        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Select your financial goals. We'll provide personalized insights to help you achieve them.
            </p>

            <div className="space-y-3">
              {[
                { id: 'emergency_fund', label: 'Build Emergency Fund', desc: 'Save 3-6 months of expenses' },
                { id: 'debt_payoff', label: 'Pay Off Debt', desc: 'Eliminate credit card or loan debt' },
                { id: 'save_more', label: 'Save More Money', desc: 'Increase monthly savings rate' },
                { id: 'invest_wisely', label: 'Invest Wisely', desc: 'Grow wealth through investments' },
                { id: 'budget_better', label: 'Budget Better', desc: 'Improve spending control' },
                { id: 'track_expenses', label: 'Track Expenses', desc: 'Better understand spending habits' }
              ].map((goal) => (
                <label
                  key={goal.id}
                  className={`flex items-start space-x-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                    onboardingData.goals.includes(goal.id)
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={onboardingData.goals.includes(goal.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setOnboardingData(prev => ({
                          ...prev,
                          goals: [...prev.goals, goal.id]
                        }));
                      } else {
                        setOnboardingData(prev => ({
                          ...prev,
                          goals: prev.goals.filter(g => g !== goal.id)
                        }));
                      }
                    }}
                    className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 mt-0.5"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
                      {goal.label}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {goal.desc}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {onboardingData.goals.length > 0 && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-200">
                Great choices! We'll tailor our AI insights to help you achieve these goals.
              </p>
            </div>
          )}
        </div>
      )
    },
    {
      id: 'complete',
      title: 'You\'re All Set!',
      subtitle: 'Your personalized financial dashboard is ready',
      icon: Check,
      content: (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-white" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Setup Complete!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We've created a personalized financial profile based on your information.
              Here's what we've set up for you:
            </p>
          </div>

          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <Wallet className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Income Tracking
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Monthly income: ${onboardingData.monthlyIncome || '0'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Budget Categories
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {onboardingData.mainCategories.length} categories set up
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <Brain className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  AI Insights
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Personalized recommendations enabled
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
            <p className="text-sm text-primary-800 dark:text-primary-200">
              💡 <strong>Pro tip:</strong> Upgrade to Premium to unlock advanced AI features and unlimited insights!
            </p>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Create initial data based on onboarding responses
    if (onboardingData.monthlyIncome) {
      const incomeAmount = parseFloat(onboardingData.monthlyIncome);
      if (!isNaN(incomeAmount) && incomeAmount > 0) {
        // Add a sample income transaction
        addTransaction({
          amount: incomeAmount,
          category: 'Salary',
          description: 'Monthly Salary',
          date: new Date().toISOString().split('T')[0],
          type: 'income'
        });
      }
    }

    // Create budget suggestions
    if (onboardingData.mainCategories.length > 0 && onboardingData.monthlyIncome) {
      const monthlyIncome = parseFloat(onboardingData.monthlyIncome);
      const budgetAllocations = {
        'Groceries': 0.15,
        'Dining': 0.10,
        'Transportation': 0.12,
        'Entertainment': 0.08,
        'Shopping': 0.10,
        'Bills': 0.20,
        'Health': 0.08,
        'Education': 0.05,
        'Travel': 0.05,
        'Other': 0.07
      };

      onboardingData.mainCategories.forEach(category => {
        const allocation = budgetAllocations[category] || 0.05;
        const budgetLimit = Math.round(monthlyIncome * allocation);

        addBudget({
          category,
          limit: budgetLimit,
          spent: 0
        });
      });
    }

    onComplete();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return true; // Welcome step
      case 1: return onboardingData.monthlyIncome && parseFloat(onboardingData.monthlyIncome) > 0;
      case 2: return onboardingData.mainCategories.length > 0;
      case 3: return true; // Goals are optional
      case 4: return true; // Complete step
      default: return false;
    }
  };

  const currentStepData = steps[currentStep];
  const CurrentIcon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <CurrentIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {currentStepData.title}
              </span>
            </div>
            <button
              onClick={onSkip}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 flex items-center space-x-1"
            >
              <X className="w-4 h-4" />
              <span>Skip</span>
            </button>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        {/* Content */}
        <div className="card">
          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {currentStepData.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {currentStepData.subtitle}
              </p>
            </div>

            {currentStepData.content}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center space-x-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white disabled:text-gray-500 dark:disabled:text-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <span>
                  {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
