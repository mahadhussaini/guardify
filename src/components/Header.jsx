import React, { useState, useEffect } from 'react';
import { Moon, Sun, Bell, LogOut, Settings, Crown, Shield, CreditCard, User, ChevronDown, Menu } from 'lucide-react';
import logo from '../assets/logo.svg';

const Header = ({
  darkMode,
  toggleDarkMode,
  user,
  onLogout,
  onShowPricing,
  onShowProfile,
  onShowNotifications,
  onToggleSidebar
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  // Simulate unread notification count
  useEffect(() => {
    // In a real app, this would fetch from an API or local storage
    const mockUnreadCount = Math.floor(Math.random() * 5);
    setUnreadNotifications(mockUnreadCount);
  }, []);

  const getSubscriptionBadge = () => {
    if (user?.subscription === 'pro') {
      return {
        text: 'Pro',
        color: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white',
        icon: Crown
      };
    } else if (user?.subscription === 'premium') {
      return {
        text: 'Premium',
        color: 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white',
        icon: Shield
      };
    } else {
      return {
        text: 'Free',
        color: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
        icon: null
      };
    }
  };

  const subscriptionBadge = getSubscriptionBadge();
  const SubscriptionIcon = subscriptionBadge.icon;

  const handleLogout = () => {
    setShowUserMenu(false);
    onLogout();
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const isSubscriptionExpiring = () => {
    if (!user?.subscriptionExpires || user?.subscription === 'free') return false;
    const expiryDate = new Date(user.subscriptionExpires);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            {/* Mobile Menu Button */}
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 -m-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg">
              <img src={logo} alt="Guardify Logo" className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
                Guardify
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                AI-Powered Financial Guardian
              </p>
            </div>
            {/* Mobile title */}
            <div className="sm:hidden">
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Guardify
              </h1>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Subscription Status - Hidden on mobile */}
            {user && (
              <div className="hidden lg:flex items-center space-x-2">
                <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${subscriptionBadge.color}`}>
                  {SubscriptionIcon && <SubscriptionIcon className="w-3 h-3" />}
                  <span>{subscriptionBadge.text}</span>
                </div>
                {isSubscriptionExpiring() && (
                  <div className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                    Expires soon
                  </div>
                )}
              </div>
            )}

            {/* Notifications */}
            <button
              onClick={onShowNotifications}
              className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </span>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* User Menu */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 sm:space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {getUserInitials(user.name)}
                    </span>
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {user.name}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${subscriptionBadge.color}`}>
                        {subscriptionBadge.text}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>

                {/* User Dropdown Menu */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <p className="font-medium text-gray-900 dark:text-gray-100">{user.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                      <div className="mt-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${subscriptionBadge.color}`}>
                          {subscriptionBadge.text} Plan
                        </span>
                      </div>
                    </div>

                    <div className="py-2">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onShowProfile && onShowProfile();
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        <User className="w-4 h-4" />
                        <span>Profile & Settings</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onShowPricing();
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Subscription</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          // Navigate to settings
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        <Settings className="w-4 h-4" />
                        <span>Preferences</span>
                      </button>

                      <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>

                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
