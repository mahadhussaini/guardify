import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Monitor } from 'lucide-react';

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Listen for the beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    // Listen for successful installation
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowPrompt(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Check if it's been more than 3 days since last prompt
    const lastPromptDate = localStorage.getItem('pwa_prompt_last_shown');
    const daysSinceLastPrompt = lastPromptDate
      ? Math.floor((Date.now() - parseInt(lastPromptDate)) / (1000 * 60 * 60 * 24))
      : Infinity;

    if (daysSinceLastPrompt > 3) {
      // Show prompt after 5 seconds if no beforeinstallprompt event
      setTimeout(() => {
        if (!isInstalled && !deferredPrompt) {
          setShowPrompt(true);
        }
      }, 5000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [isInstalled, deferredPrompt]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setIsInstalled(true);
    }

    setDeferredPrompt(null);
    setShowPrompt(false);
    localStorage.setItem('pwa_prompt_last_shown', Date.now().toString());
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa_prompt_last_shown', Date.now().toString());
  };

  // Don't show if already installed or no prompt available
  if (isInstalled || !showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Install Guardify App
              </h3>
              <button
                onClick={handleDismiss}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Get the full experience with offline access, push notifications, and native app feel.
            </p>

            <div className="flex items-center space-x-4 mb-3">
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <Monitor className="w-3 h-3" />
                <span>Desktop</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <Smartphone className="w-3 h-3" />
                <span>Mobile</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleInstall}
                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors flex items-center justify-center space-x-1"
              >
                <Download className="w-4 h-4" />
                <span>Install App</span>
              </button>

              <button
                onClick={handleDismiss}
                className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>

        {/* Installation Benefits */}
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
              <span>Offline Access</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
              <span>Push Notifications</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
              <span>Native Experience</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
              <span>Quick Launch</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
