import React, { useState } from 'react';
import { ArrowLeft, Check, X, Crown, Zap, CreditCard, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.svg';

const Pricing = ({ onBack, onUpgrade }) => {
  const { user, upgradeSubscription } = useAuth();
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started',
      icon: null,
      price: {
        monthly: 0,
        yearly: 0
      },
      features: [
        'Basic expense tracking',
        'Simple budgeting tools',
        'Financial overview dashboard',
        'Up to 50 transactions per month',
        'Basic categorization',
        'Mobile app access'
      ],
      limitations: [
        'Limited AI insights',
        'No advanced forecasting',
        'No export features',
        'Basic support only'
      ],
      popular: false,
      current: user?.subscription === 'free'
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Unlock AI-powered insights',
      icon: 'logo',
      price: {
        monthly: 9.99,
        yearly: 99.99
      },
      originalPrice: {
        monthly: 14.99,
        yearly: 149.99
      },
      features: [
        'Everything in Free',
        'AI-powered categorization',
        'Advanced expense analysis',
        'Spending pattern insights',
        'Budget recommendations',
        'Export to CSV/PDF',
        'Priority email support',
        'Unlimited transactions',
        'Advanced forecasting (3 months)',
        'Custom budget alerts'
      ],
      limitations: [],
      popular: true,
      current: user?.subscription === 'premium',
      badge: 'Most Popular'
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'Complete financial management suite',
      icon: Crown,
      price: {
        monthly: 19.99,
        yearly: 199.99
      },
      originalPrice: {
        monthly: 29.99,
        yearly: 299.99
      },
      features: [
        'Everything in Premium',
        'Family account management',
        'Investment tracking',
        'Advanced forecasting (12 months)',
        'Custom reports & analytics',
        'API access for integrations',
        'Phone & priority support',
        'White-label options',
        'Advanced security features',
        'Multi-currency support',
        'Tax optimization insights'
      ],
      limitations: [],
      popular: false,
      current: user?.subscription === 'pro',
      badge: 'Best Value'
    }
  ];

  const handleUpgrade = (planId) => {
    if (planId === user?.subscription) return;

    upgradeSubscription(planId);
    onUpgrade && onUpgrade(planId);
  };

  const calculateSavings = (plan) => {
    if (!plan.originalPrice) return 0;
    const original = plan.originalPrice[billingPeriod];
    const current = plan.price[billingPeriod];
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
            Unlock the full power of Guardify's AI-driven financial management.
            Start free and upgrade anytime to access advanced features.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-8">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                billingPeriod === 'monthly'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors relative ${
                billingPeriod === 'yearly'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                SAVE 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isCurrent = plan.current;
            const savings = calculateSavings(plan);

            return (
              <div
                key={plan.id}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 transition-all duration-200 ${
                  plan.popular
                    ? 'border-primary-500 shadow-primary-100 dark:shadow-primary-900/20 scale-105'
                    : 'border-gray-200 dark:border-gray-700 hover:shadow-xl'
                } ${isCurrent ? 'ring-2 ring-green-500' : ''}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>{plan.badge}</span>
                    </div>
                  </div>
                )}

                {/* Current Plan Badge */}
                {isCurrent && (
                  <div className="absolute -top-4 right-4">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Current Plan
                    </div>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center mb-4">
                      {Icon === 'logo' ? (
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <img src={logo} alt={`${plan.name} Logo`} className="w-8 h-8" />
                        </div>
                      ) : Icon ? (
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          plan.id === 'pro' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                          plan.id === 'premium' ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' :
                          'bg-gradient-to-br from-gray-400 to-gray-500'
                        }`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                          <Zap className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {plan.description}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                        ${plan.price[billingPeriod]}
                      </span>
                      {plan.price[billingPeriod] > 0 && (
                        <span className="text-gray-500 dark:text-gray-400">
                          /{billingPeriod === 'yearly' ? 'year' : 'month'}
                        </span>
                      )}
                    </div>

                    {plan.originalPrice && plan.originalPrice[billingPeriod] !== plan.price[billingPeriod] && (
                      <div className="mt-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                          ${plan.originalPrice[billingPeriod]}/{billingPeriod === 'yearly' ? 'year' : 'month'}
                        </span>
                        <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400">
                          Save {savings}%
                        </span>
                      </div>
                    )}

                    {plan.price[billingPeriod] === 0 && (
                      <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Free forever
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {feature}
                        </span>
                      </div>
                    ))}

                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-500 dark:text-gray-500 line-through">
                          {limitation}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={isCurrent}
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                      isCurrent
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                        : plan.popular
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl'
                        : 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-white'
                    }`}
                  >
                    {isCurrent ? 'Current Plan' : plan.price[billingPeriod] === 0 ? 'Get Started Free' : 'Upgrade Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Can I change my plan anytime?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Our Free plan gives you access to basic features. You can upgrade anytime to unlock premium AI features.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Can I cancel my subscription?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Yes, you can cancel your subscription at any time from your account settings. You'll retain access until the end of your billing period.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Do you offer refunds?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We offer a 30-day money-back guarantee for all paid plans. Contact support for refund requests.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Is my data secure?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Absolutely. We use bank-level encryption and never share your financial data with third parties.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
                      <h2 className="text-3xl font-bold mb-4">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Join thousands of users who trust Guardify with their financial future.
          </p>
            <button
              onClick={onBack}
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
