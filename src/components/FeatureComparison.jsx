import React, { useState } from 'react';
import { Check, X, Crown, Shield, Zap, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const FeatureComparison = ({ onUpgrade, compact = false }) => {
  const { user, isPremium } = useAuth();
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const plans = [
    {
      name: 'Free',
      price: '$0',
      icon: null,
      color: 'text-gray-600',
      popular: false,
      current: user?.subscription === 'free'
    },
    {
      name: 'Premium',
      price: '$9.99/mo',
      icon: Shield,
      color: 'text-yellow-600',
      popular: true,
      current: user?.subscription === 'premium'
    },
    {
      name: 'Pro',
      price: '$19.99/mo',
      icon: Crown,
      color: 'text-purple-600',
      popular: false,
      current: user?.subscription === 'pro'
    }
  ];

  const features = [
    {
      category: 'Core Features',
      items: [
        { name: 'Expense Tracking', free: true, premium: true, pro: true },
        { name: 'Income Tracking', free: true, premium: true, pro: true },
        { name: 'Basic Budgeting', free: true, premium: true, pro: true },
        { name: 'Financial Dashboard', free: true, premium: true, pro: true },
        { name: 'Mobile App', free: true, premium: true, pro: true }
      ]
    },
    {
      category: 'AI Features',
      items: [
        { name: 'Smart Categorization', free: false, premium: true, pro: true },
        { name: 'AI Spending Insights', free: false, premium: true, pro: true },
        { name: 'Advanced Forecasting', free: false, premium: true, pro: true },
        { name: 'Personalized Recommendations', free: false, premium: true, pro: true },
        { name: 'Unlimited AI Requests', free: false, premium: true, pro: true }
      ]
    },
    {
      category: 'Limits & Usage',
      items: [
        { name: 'Monthly Transactions', free: '50', premium: 'Unlimited', pro: 'Unlimited' },
        { name: 'Active Budgets', free: '5', premium: 'Unlimited', pro: 'Unlimited' },
        { name: 'Data Export', free: false, premium: true, pro: true },
        { name: 'Historical Data', free: '3 months', premium: 'Unlimited', pro: 'Unlimited' }
      ]
    },
    {
      category: 'Advanced Features',
      items: [
        { name: 'Family Accounts', free: false, premium: false, pro: true },
        { name: 'Investment Tracking', free: false, premium: false, pro: true },
        { name: 'API Access', free: false, premium: false, pro: true },
        { name: 'Custom Reports', free: false, premium: false, pro: true },
        { name: 'Priority Support', free: false, premium: false, pro: true }
      ]
    }
  ];

  const displayFeatures = showAllFeatures ? features : [features[0], features[1]];

  if (compact) {
    return (
      <div className="bg-gradient-to-r from-primary-50 to-success-50 dark:from-primary-900/20 dark:to-success-900/20 rounded-lg p-4 border border-primary-200 dark:border-primary-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Why Upgrade?
          </h3>
          <button
            onClick={onUpgrade}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            View Plans
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">AI Insights</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Smart analysis of your spending patterns</p>
          </div>

          <div className="text-center">
            <Zap className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Unlimited Usage</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">No limits on transactions or features</p>
          </div>

          <div className="text-center">
            <Crown className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Advanced Tools</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Forecasting, investment tracking, and more</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Plan Comparison
        </h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowAllFeatures(!showAllFeatures)}
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
          >
            {showAllFeatures ? 'Show Less' : 'Show All Features'}
          </button>
          {!isPremium && (
            <button
              onClick={onUpgrade}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Upgrade Now
            </button>
          )}
        </div>
      </div>

      {/* Plans Header */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4"></div>
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          return (
            <div
              key={index}
              className={`p-4 rounded-lg text-center border-2 transition-colors ${
                plan.current
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : plan.popular
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-center justify-center mb-2">
                {Icon ? (
                  <Icon className={`w-6 h-6 ${plan.color}`} />
                ) : (
                  <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                )}
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">{plan.name}</h3>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{plan.price}</p>
              {plan.current && (
                <span className="inline-block mt-2 px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-xs rounded-full">
                  Current Plan
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Features */}
      <div className="space-y-6">
        {displayFeatures.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              {category.category}
            </h3>
            <div className="space-y-3">
              {category.items.map((feature, featureIndex) => (
                <div key={featureIndex} className="grid grid-cols-4 gap-4 py-2 border-b border-gray-100 dark:border-gray-700">
                  <div className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {feature.name}
                  </div>
                  <div className="flex justify-center">
                    {typeof feature.free === 'boolean' ? (
                      feature.free ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {feature.free}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-center">
                    {typeof feature.premium === 'boolean' ? (
                      feature.premium ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {feature.premium}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-center">
                    {typeof feature.pro === 'boolean' ? (
                      feature.pro ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {feature.pro}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      {!isPremium && (
        <div className="mt-8 p-6 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-white text-center">
          <h3 className="text-xl font-bold mb-2">Ready to Upgrade?</h3>
          <p className="mb-4 opacity-90">
            Unlock advanced AI features and take your financial management to the next level.
          </p>
          <button
            onClick={onUpgrade}
            className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2 mx-auto"
          >
            <span>Choose Your Plan</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default FeatureComparison;
