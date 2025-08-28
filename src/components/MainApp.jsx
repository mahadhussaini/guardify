import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import ExpenseTracker from './ExpenseTracker';
import BudgetPlanner from './BudgetPlanner';
import AIInsights from './AIInsights';
import Forecasting from './Forecasting';
import SubscriptionBanner from './SubscriptionBanner';
import UsageLimits from './UsageLimits';
import FeatureComparison from './FeatureComparison';
import UserProfile from './UserProfile';
import ProtectedRoute from './ProtectedRoute';
import AdvancedAnalytics from './AdvancedAnalytics';
import InvestmentTracker from './InvestmentTracker';
import FinancialGoals from './FinancialGoals';
import BillReminders from './BillReminders';
import FinancialEducation from './FinancialEducation';
import DataImportExport from './DataImportExport';
import TaxPreparation from './TaxPreparation';
import AIRecommendations from './AIRecommendations';
import FamilyAccounts from './FamilyAccounts';
import SecuritySettings from './SecuritySettings';
import NotificationCenter from './NotificationCenter';
import MultiCurrency from './MultiCurrency';
import CreditMonitoring from './CreditMonitoring';
import InsuranceManagement from './InsuranceManagement';
import Gamification from './Gamification';
import VoiceCommands from './VoiceCommands';
import AdvancedSearch from './AdvancedSearch';
import DataBackup from './DataBackup';
import RealEstate from './RealEstate';
import PWAInstallPrompt from './PWAInstallPrompt';

function MainApp({ onShowPricing }) {
  const { user, logout, updateUser, isPremium } = useAuth();
  const { transactions, budgets, addTransaction, updateBudget, addBudget } = useData();

  // Ensure data is never null or undefined
  const safeTransactions = transactions || [];
  const safeBudgets = budgets || [];
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Load user's theme preference
  useEffect(() => {
    if (user?.preferences?.theme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, [user]);

  // Toggle dark mode and save preference
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);

    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Update user preferences
    updateUser({
      preferences: {
        ...user.preferences,
        theme: newDarkMode ? 'dark' : 'light'
      }
    });
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard transactions={safeTransactions} budgets={safeBudgets} />;
      case 'tracker':
        return <ExpenseTracker transactions={safeTransactions} onAddTransaction={addTransaction} />;
      case 'budget':
        return <BudgetPlanner budgets={safeBudgets} onUpdateBudget={updateBudget} onAddBudget={addBudget} />;
      case 'insights':
        return (
          <ProtectedRoute requirePremium={true}>
            <AIInsights transactions={safeTransactions} budgets={safeBudgets} />
          </ProtectedRoute>
        );
      case 'forecasting':
        return (
          <ProtectedRoute requirePremium={true}>
            <Forecasting transactions={safeTransactions} />
          </ProtectedRoute>
        );
      case 'analytics':
        return (
          <ProtectedRoute requirePremium={true}>
            <AdvancedAnalytics />
          </ProtectedRoute>
        );
      case 'investments':
        return (
          <ProtectedRoute requirePremium={true}>
            <InvestmentTracker />
          </ProtectedRoute>
        );
      case 'goals':
        return <FinancialGoals />;
      case 'bills':
        return <BillReminders />;
      case 'education':
        return <FinancialEducation />;
      case 'import_export':
        return <DataImportExport onClose={() => setActiveTab('dashboard')} />;
      case 'taxes':
        return (
          <ProtectedRoute requirePremium={true}>
            <TaxPreparation />
          </ProtectedRoute>
        );
      case 'ai_recommendations':
        return (
          <ProtectedRoute requirePremium={true}>
            <AIRecommendations />
          </ProtectedRoute>
        );
      case 'family':
        return (
          <ProtectedRoute requirePro={true}>
            <FamilyAccounts />
          </ProtectedRoute>
        );
      case 'security':
        return <SecuritySettings />;
      case 'notifications':
        return <NotificationCenter onClose={() => setActiveTab('dashboard')} />;
      case 'multi-currency':
        return (
          <ProtectedRoute requirePremium={true}>
            <MultiCurrency />
          </ProtectedRoute>
        );
      case 'credit-monitoring':
        return (
          <ProtectedRoute requirePremium={true}>
            <CreditMonitoring />
          </ProtectedRoute>
        );
      case 'insurance':
        return (
          <ProtectedRoute requirePremium={true}>
            <InsuranceManagement />
          </ProtectedRoute>
        );
      case 'gamification':
        return <Gamification />;
      case 'voice-commands':
        return (
          <ProtectedRoute requirePremium={true}>
            <VoiceCommands />
          </ProtectedRoute>
        );
      case 'advanced-search':
        return <AdvancedSearch />;
      case 'data-backup':
        return (
          <ProtectedRoute requirePremium={true}>
            <DataBackup />
          </ProtectedRoute>
        );
      case 'real-estate':
        return (
          <ProtectedRoute requirePremium={true}>
            <RealEstate />
          </ProtectedRoute>
        );
      default:
        return <Dashboard transactions={safeTransactions} budgets={safeBudgets} />;
    }
  };

    return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Subscription Banner */}
      <SubscriptionBanner
        onUpgrade={onShowPricing}
        onDismiss={() => {}}
      />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onShowPricing={onShowPricing}
          user={user}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Header */}
          <Header
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            user={user}
            onLogout={logout}
            onShowPricing={onShowPricing}
            onShowProfile={() => setShowUserProfile(true)}
            onShowNotifications={() => setShowNotificationCenter(true)}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
          />

          {/* Page Content */}
          <main className="p-4 sm:p-6 lg:p-8">
            {/* Usage Limits for Free Users */}
            <UsageLimits onUpgrade={onShowPricing} />

            {/* Feature Comparison for Free Users */}
            {activeTab === 'dashboard' && !isPremium && (
              <FeatureComparison
                onUpgrade={onShowPricing}
                compact={true}
              />
            )}

            {/* Main Content */}
            <div className="mt-6">
              {renderActiveComponent()}
            </div>
          </main>
        </div>
      </div>

      {/* User Profile Modal */}
      {showUserProfile && (
        <UserProfile onClose={() => setShowUserProfile(false)} />
      )}

      {/* Notification Center */}
      {showNotificationCenter && (
        <NotificationCenter onClose={() => setShowNotificationCenter(false)} />
      )}

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
}

export default MainApp;
