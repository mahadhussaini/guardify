import React from 'react';
import { Sparkles } from 'lucide-react';
import logo from '../assets/logo.svg';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
      <div className="text-center">
        {/* Logo Animation */}
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <img src={logo} alt="Guardify Logo" className="w-12 h-12" />
          </div>

          {/* Floating elements */}
          <div className="absolute -top-2 -right-2">
            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>
          <div className="absolute -bottom-2 -left-2">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Guardify
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            AI-Powered Financial Guardian
          </p>

          {/* Loading Animation */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Loading your financial dashboard...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-xs mx-auto">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
            <div className="bg-primary-600 h-1 rounded-full animate-pulse" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
