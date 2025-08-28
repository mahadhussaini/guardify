import React from 'react';
import {
  LayoutDashboard,
  Receipt,
  Target,
  Brain,
  TrendingUp,
  Settings,
  HelpCircle,
  CreditCard,
  Crown,
  Zap,
  Lock,
  BarChart3,
  PiggyBank,
  GraduationCap,
  Bell,
  BookOpen,
  FileText,
  User,
  Users,
  Shield,
  Award,
  Heart,
  Trophy,
  Mic,
  Search,
  Cloud,
  Building,
  Menu,
  X,
  Globe
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ activeTab, setActiveTab, onShowPricing, user, isOpen, onToggle }) => {
  const { isPremium, isPro } = useAuth();
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Financial overview',
      restricted: false
    },
    {
      id: 'tracker',
      label: 'Expense Tracker',
      icon: Receipt,
      description: 'Log transactions',
      restricted: false
    },
    {
      id: 'budget',
      label: 'Budget Planner',
      icon: Target,
      description: 'Set spending limits',
      restricted: false
    },
    {
      id: 'insights',
      label: 'AI Insights',
      icon: Brain,
      description: 'Smart analysis',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for AI-powered insights'
    },
    {
      id: 'forecasting',
      label: 'Forecasting',
      icon: TrendingUp,
      description: 'Future predictions',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for advanced forecasting'
    },
    {
      id: 'analytics',
      label: 'Advanced Analytics',
      icon: BarChart3,
      description: 'Deep financial insights',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for advanced analytics'
    },
    {
      id: 'investments',
      label: 'Investments',
      icon: PiggyBank,
      description: 'Portfolio tracking',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for investment tracking'
    },
    {
      id: 'goals',
      label: 'Financial Goals',
      icon: Target,
      description: 'Goal tracking',
      restricted: false
    },
    {
      id: 'bills',
      label: 'Bill Reminders',
      icon: Bell,
      description: 'Payment tracking',
      restricted: false
    },
    {
      id: 'education',
      label: 'Education',
      icon: BookOpen,
      description: 'Financial literacy',
      restricted: false
    },
    {
      id: 'import_export',
      label: 'Import/Export',
      icon: Settings,
      description: 'Data management',
      restricted: false
    },
    {
      id: 'taxes',
      label: 'Tax Prep',
      icon: FileText,
      description: 'Tax preparation',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for tax preparation tools'
    },
    {
      id: 'ai_recommendations',
      label: 'AI Insights',
      icon: Brain,
      description: 'Smart recommendations',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for AI-powered recommendations'
    },
    {
      id: 'family',
      label: 'Family Accounts',
      icon: Users,
      description: 'Collaborative finances',
      restricted: !isPro,
      upgradeMessage: 'Upgrade to Pro for family account sharing'
    },
    {
      id: 'security',
      label: 'Security',
      icon: Shield,
      description: 'Account security',
      restricted: false
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      description: 'Notification center',
      restricted: false
    },
    {
      id: 'multi-currency',
      label: 'Multi-Currency',
      icon: Globe,
      description: 'International finance',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for multi-currency support'
    },
    {
      id: 'credit-monitoring',
      label: 'Credit Monitoring',
      icon: Award,
      description: 'Credit score tracking',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for credit monitoring'
    },
    {
      id: 'insurance',
      label: 'Insurance',
      icon: Heart,
      description: 'Policy management',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for insurance tracking'
    },
    {
      id: 'gamification',
      label: 'Achievements',
      icon: Trophy,
      description: 'Level up & rewards',
      restricted: false
    },
    {
      id: 'voice-commands',
      label: 'Voice Commands',
      icon: Mic,
      description: 'Voice control',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for voice commands'
    },
    {
      id: 'advanced-search',
      label: 'Advanced Search',
      icon: Search,
      description: 'Search & filter',
      restricted: false
    },
    {
      id: 'data-backup',
      label: 'Data Backup',
      icon: Cloud,
      description: 'Backup & recovery',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for data backup'
    },
    {
      id: 'real-estate',
      label: 'Real Estate',
      icon: Building,
      description: 'Property tracking',
      restricted: !isPremium,
      upgradeMessage: 'Upgrade to Premium for real estate tracking'
    }
  ];

  const bottomMenuItems = [
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      description: 'App preferences'
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: HelpCircle,
      description: 'Get assistance'
    }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:min-h-screen lg:bg-white lg:dark:bg-gray-800 lg:shadow-lg">
        <div className="flex-1 px-4 py-6 space-y-2">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Main Menu
            </h3>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              if (item.restricted) {
                return (
                  <div key={item.id} className="relative group">
                    <button
                      onClick={() => onShowPricing && onShowPricing()}
                      className="w-full sidebar-item opacity-60 cursor-pointer hover:opacity-80"
                    >
                      <div className="relative">
                        <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <Lock className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-medium">{item.label}</div>
                        <div className="text-xs text-yellow-600 dark:text-yellow-400">
                          Premium Feature
                        </div>
                      </div>
                    </button>

                    {/* Tooltip */}
                    <div className="absolute left-full ml-2 top-0 w-48 p-2 bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 hidden xl:block">
                      {item.upgradeMessage}
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full sidebar-item ${isActive ? 'active' : ''}`}
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Stats Card */}
          {!isPremium ? (
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4 mt-6 border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-center mb-2">
                <Crown className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                <span className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                  Unlock Premium
                </span>
              </div>
              <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-3">
                Get AI insights, advanced forecasting, and unlimited features
              </p>
              <button
                onClick={() => onShowPricing && onShowPricing()}
                className="w-full bg-yellow-600 hover:bg-yellow-700 text-white text-xs py-2 px-3 rounded-md transition-colors font-medium"
              >
                Upgrade Now
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-4 mt-6">
              <div className="flex items-center mb-2">
                {isPro ? (
                  <Crown className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
                ) : (
                  <Zap className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" />
                )}
                <span className="text-sm font-medium text-primary-900 dark:text-primary-100">
                  {isPro ? 'Pro Plan' : 'Premium Plan'}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-700 dark:text-primary-300">AI Insights</span>
                  <span className="font-semibold text-primary-900 dark:text-primary-100">
                    {isPro ? 'Unlimited' : 'Advanced'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-700 dark:text-primary-300">Forecasting</span>
                  <span className="font-semibold text-primary-900 dark:text-primary-100">
                    {isPro ? '12 Months' : '3 Months'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-700 dark:text-primary-300">Family Accounts</span>
                  <span className="font-semibold text-primary-900 dark:text-primary-100">
                    {isPro ? 'Enabled' : 'Not Available'}
                  </span>
                </div>
                {user?.subscriptionExpires && (
                  <div className="mt-2 text-xs text-primary-600 dark:text-primary-400">
                    Renews: {new Date(user.subscriptionExpires).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bottom Menu */}
          <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Settings
            </h3>
            {bottomMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full sidebar-item ${isActive ? 'active' : ''}`}
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={onToggle}
          />

          {/* Drawer */}
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white dark:bg-gray-800 shadow-xl transform transition-transform">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Menu
                </h2>
                <button
                  onClick={onToggle}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                <div className="mb-6">
                  <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Main Menu
                  </h3>
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    if (item.restricted) {
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            onShowPricing && onShowPricing();
                            onToggle();
                          }}
                          className="w-full sidebar-item opacity-60 cursor-pointer hover:opacity-80"
                        >
                          <div className="relative">
                            <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                            <Lock className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500" />
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{item.label}</div>
                            <div className="text-xs text-yellow-600 dark:text-yellow-400">
                              Premium Feature
                            </div>
                          </div>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          onToggle();
                        }}
                        className={`w-full sidebar-item ${isActive ? 'active' : ''}`}
                      >
                        <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <div className="flex-1 text-left">
                          <div className="font-medium">{item.label}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {item.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Stats Card */}
                {!isPremium ? (
                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4 mt-6 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center mb-2">
                      <Crown className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                      <span className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                        Unlock Premium
                      </span>
                    </div>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-3">
                      Get AI insights, advanced forecasting, and unlimited features
                    </p>
                    <button
                      onClick={() => {
                        onShowPricing && onShowPricing();
                        onToggle();
                      }}
                      className="w-full bg-yellow-600 hover:bg-yellow-700 text-white text-xs py-2 px-3 rounded-md transition-colors font-medium"
                    >
                      Upgrade Now
                    </button>
                  </div>
                ) : (
                  <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-4 mt-6">
                    <div className="flex items-center mb-2">
                      {isPro ? (
                        <Crown className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
                      ) : (
                        <Zap className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" />
                      )}
                      <span className="text-sm font-medium text-primary-900 dark:text-primary-100">
                        {isPro ? 'Pro Plan' : 'Premium Plan'}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-primary-700 dark:text-primary-300">AI Insights</span>
                        <span className="font-semibold text-primary-900 dark:text-primary-100">
                          {isPro ? 'Unlimited' : 'Advanced'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-primary-700 dark:text-primary-300">Forecasting</span>
                        <span className="font-semibold text-primary-900 dark:text-primary-100">
                          {isPro ? '12 Months' : '3 Months'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-primary-700 dark:text-primary-300">Family Accounts</span>
                        <span className="font-semibold text-primary-900 dark:text-primary-100">
                          {isPro ? 'Enabled' : 'Not Available'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Menu */}
                <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Settings
                  </h3>
                  {bottomMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          onToggle();
                        }}
                        className={`w-full sidebar-item ${isActive ? 'active' : ''}`}
                      >
                        <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <div className="flex-1 text-left">
                          <div className="font-medium">{item.label}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {item.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
