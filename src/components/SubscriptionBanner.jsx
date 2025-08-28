import React, { useState } from 'react';
import { Crown, X, Zap, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const SubscriptionBanner = ({ onUpgrade, onDismiss }) => {
  const { user, isPremium } = useAuth();
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible || isPremium) return null;

  const getDaysUntilExpiry = () => {
    if (!user?.subscriptionExpires) return null;
    const expiry = new Date(user.subscriptionExpires);
    const now = new Date();
    const diffTime = expiry - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilExpiry();
  const isExpiringSoon = daysLeft !== null && daysLeft <= 7 && daysLeft > 0;

  return (
    <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white px-4 py-3 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-full">
            {isExpiringSoon ? (
              <Clock className="w-5 h-5" />
            ) : (
              <Crown className="w-5 h-5" />
            )}
          </div>
          <div>
            <p className="font-semibold text-sm">
              {isExpiringSoon
                ? `Your ${user?.subscription === 'premium' ? 'Premium' : 'Pro'} plan expires in ${daysLeft} days`
                : 'Unlock Premium Features'
              }
            </p>
            <p className="text-xs opacity-90">
              {isExpiringSoon
                ? 'Renew now to keep your advanced AI features'
                : 'Get AI insights, advanced forecasting, and unlimited features'
              }
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              onUpgrade && onUpgrade();
              setIsVisible(false);
            }}
            className="bg-white text-yellow-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors flex items-center space-x-2"
          >
            <Zap className="w-4 h-4" />
            <span>{isExpiringSoon ? 'Renew Now' : 'Upgrade'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsVisible(false);
              onDismiss && onDismiss();
            }}
            className="text-white/80 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionBanner;
