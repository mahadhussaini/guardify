import React, { useState } from 'react';
import {
  User,
  Mail,
  Calendar,
  Crown,
  Edit,
  Save,
  X,
  Camera,
  Key,
  Download,
  Trash2,
  CreditCard,
  Settings
} from 'lucide-react';
import logo from '../assets/logo.svg';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const UserProfile = ({ onClose }) => {
  const { user, updateUser, logout } = useAuth();
  const { transactions, budgets } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSaveProfile = () => {
    updateUser(editForm);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    // Mock password change - in real app this would call API
    if (passwordForm.newPassword === passwordForm.confirmPassword) {
      alert('Password updated successfully!');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordChange(false);
    } else {
      alert('New passwords do not match');
    }
  };

  const handleDataExport = () => {
    const exportData = {
      user: {
        name: user.name,
        email: user.email,
        subscription: user.subscription,
        createdAt: user.createdAt
      },
      transactions,
      budgets,
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desaign-data-${user.email}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAccountDeletion = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Mock account deletion - in real app this would call API
      localStorage.removeItem(`desaign_data_${user.id}`);
      logout();
      alert('Account deleted successfully');
    }
  };

  const getSubscriptionInfo = () => {
    if (user?.subscription === 'pro') {
      return {
        name: 'Pro',
        color: 'bg-gradient-to-r from-purple-500 to-purple-600',
        icon: Crown,
        features: ['All Premium features', 'Family accounts', 'Investment tracking', 'API access', 'Priority support']
      };
    } else if (user?.subscription === 'premium') {
      return {
        name: 'Premium',
        color: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
        icon: 'logo',
        features: ['AI insights', 'Advanced forecasting', 'Unlimited transactions', 'Export features', 'Email support']
      };
    } else {
      return {
        name: 'Free',
        color: 'bg-gray-100 dark:bg-gray-700',
        icon: User,
        features: ['Basic tracking', 'Simple budgeting', 'Mobile access', 'Community support']
      };
    }
  };

  const subscriptionInfo = getSubscriptionInfo();
  const SubscriptionIcon = subscriptionInfo.icon;

  const userStats = {
    totalTransactions: transactions.length,
    totalIncome: transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)),
    activeBudgets: budgets.length,
    memberSince: new Date(user?.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Account Settings
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Profile */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Profile Information
                  </h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="text-sm">Edit</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={handleSaveProfile}
                        className="flex items-center space-x-2 text-green-600 hover:text-green-700"
                      >
                        <Save className="w-4 h-4" />
                        <span className="text-sm">Save</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setEditForm({ name: user?.name || '', email: user?.email || '' });
                        }}
                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-700"
                      >
                        <X className="w-4 h-4" />
                        <span className="text-sm">Cancel</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {/* Avatar */}
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div>
                      <button className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm">
                        <Camera className="w-4 h-4" />
                        <span>Change Avatar</span>
                      </button>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-900 dark:text-gray-100">{user?.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-900 dark:text-gray-100">{user?.email}</p>
                    )}
                  </div>

                  {/* Member Since */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Member Since
                    </label>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{userStats.memberSince}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Password Change */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Password & Security
                  </h3>
                  <button
                    onClick={() => setShowPasswordChange(!showPasswordChange)}
                    className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                  >
                    <Key className="w-4 h-4" />
                    <span className="text-sm">Change Password</span>
                  </button>
                </div>

                {showPasswordChange && (
                  <div className="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="input-field"
                        placeholder="Enter current password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="input-field"
                        placeholder="Enter new password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="input-field"
                        placeholder="Confirm new password"
                      />
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={handlePasswordChange}
                        className="btn-primary"
                      >
                        Update Password
                      </button>
                      <button
                        onClick={() => {
                          setShowPasswordChange(false);
                          setPasswordForm({
                            currentPassword: '',
                            newPassword: '',
                            confirmPassword: ''
                          });
                        }}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Data Management */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Data Management
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">Export Your Data</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Download all your financial data as JSON
                      </p>
                    </div>
                    <button
                      onClick={handleDataExport}
                      className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    <div>
                      <h4 className="font-medium text-red-900 dark:text-red-100">Delete Account</h4>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        Permanently delete your account and all data
                      </p>
                    </div>
                    <button
                      onClick={handleAccountDeletion}
                      className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscription & Stats Sidebar */}
            <div className="space-y-6">
              {/* Subscription Card */}
              <div className="card">
                <div className="flex items-center space-x-3 mb-4">
                  {SubscriptionIcon === 'logo' ? (
                    <img src={logo} alt="Premium Logo" className="w-6 h-6" />
                  ) : (
                    <SubscriptionIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  )}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Subscription
                  </h3>
                </div>

                <div className={`p-4 rounded-lg ${subscriptionInfo.color} mb-4`}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">
                      {subscriptionInfo.name} Plan
                    </span>
                    {user?.subscription !== 'free' && user?.subscriptionExpires && (
                      <span className="text-xs text-white/80">
                        Renews {new Date(user.subscriptionExpires).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {subscriptionInfo.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                {user?.subscription === 'free' && (
                  <button
                    onClick={() => window.location.hash = '#/pricing'}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Upgrade Now
                  </button>
                )}
              </div>

              {/* User Stats */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Your Activity
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Transactions</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {userStats.totalTransactions}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Income</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      ${userStats.totalIncome.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      ${userStats.totalExpenses.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active Budgets</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {userStats.activeBudgets}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Quick Actions
                </h3>

                <div className="space-y-2">
                  <button className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center space-x-3">
                    <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm">App Preferences</span>
                  </button>

                  <button className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm">Billing History</span>
                  </button>

                  <button className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm">Contact Support</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
