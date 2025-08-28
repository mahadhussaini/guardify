import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import LoadingScreen from './LoadingScreen';

const ProtectedRoute = ({ children, requirePremium = false, requirePro = false }) => {
  const { isAuthenticated, loading, isPremium, isPro } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    // This should redirect to login, but for now we'll just return null
    // In a real app, you'd use React Router to redirect
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Access Denied
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Please log in to access this feature.
          </p>
        </div>
      </div>
    );
  }

  if (requirePro && !isPro) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Pro Feature
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This advanced feature requires a Pro subscription. Upgrade to access family accounts, investment tracking, and API access.
          </p>
          <button
            onClick={() => window.location.hash = '#/pricing'}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Upgrade to Pro
          </button>
        </div>
      </div>
    );
  }

  if (requirePremium && !isPremium) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Premium Feature
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Unlock AI-powered insights, advanced forecasting, and unlimited features with a Premium subscription.
          </p>
          <button
            onClick={() => window.location.hash = '#/pricing'}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Upgrade to Premium
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
