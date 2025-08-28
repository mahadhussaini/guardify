import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { initPWA } from './utils/pwaUtils';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Pricing from './components/Pricing';
import Onboarding from './components/Onboarding';
import MainApp from './components/MainApp';
import LoadingScreen from './components/LoadingScreen';

function AppContent() {
  const { user, loading, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register', 'pricing', 'onboarding', 'main'

  useEffect(() => {
    if (loading) return;

    if (isAuthenticated) {
      // Check if user has completed onboarding
      const onboardingCompleted = localStorage.getItem(`guardify_onboarding_${user.id}`);
      if (!onboardingCompleted && user.subscription === 'free') {
        setCurrentView('onboarding');
      } else {
        setCurrentView('main');
      }
    } else {
      setCurrentView('login');
    }
  }, [isAuthenticated, loading, user]);

  // Initialize PWA features
  useEffect(() => {
    initPWA().then((pwaStatus) => {
      console.log('[App] PWA initialized:', pwaStatus);

      // Debug PWA status
      console.log('[PWA Debug] Service Worker:', pwaStatus?.registration ? 'Registered' : 'Failed');
      console.log('[PWA Debug] Notifications:', pwaStatus?.notificationsGranted ? 'Granted' : 'Not granted');
      console.log('[PWA Debug] Is Installed:', pwaStatus?.isInstalled ? 'Yes' : 'No');
      console.log('[PWA Debug] Can Install:', pwaStatus?.canInstall ? 'Yes' : 'No');

      // Log any PWA-related errors
      if (!pwaStatus?.registration) {
        console.warn('[PWA] Service Worker registration failed - PWA features may not work');
      }
    }).catch((error) => {
      console.error('[App] PWA initialization failed:', error);
      console.error('[PWA] Error details:', error.message);
    });
  }, []);

  const handleAuthSuccess = () => {
    if (user?.subscription === 'free') {
      setCurrentView('onboarding');
    } else {
      setCurrentView('main');
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem(`guardify_onboarding_${user.id}`, 'completed');
    setCurrentView('main');
  };

  if (loading) {
    return <LoadingScreen />;
  }

  switch (currentView) {
    case 'login':
      return (
        <Login
          onSwitchToRegister={() => setCurrentView('register')}
          onSuccess={handleAuthSuccess}
        />
      );

    case 'register':
      return (
        <Register
          onSwitchToLogin={() => setCurrentView('login')}
          onSuccess={handleAuthSuccess}
        />
      );

    case 'pricing':
      return (
        <Pricing
          onBack={() => setCurrentView(isAuthenticated ? 'main' : 'login')}
          onUpgrade={(plan) => {
            // Handle upgrade logic with selected plan
            console.log(`Upgrading to plan: ${plan}`);
            setCurrentView('main');
          }}
        />
      );

    case 'onboarding':
      return (
        <Onboarding
          onComplete={handleOnboardingComplete}
          onSkip={() => setCurrentView('main')}
        />
      );

    case 'main':
      return <MainApp onShowPricing={() => setCurrentView('pricing')} />;

    default:
      return <LoadingScreen />;
  }
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;