import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  Settings,
  X,
  CheckCircle,
  AlertTriangle,
  Info,
  DollarSign,
  Target,
  Calendar,
  TrendingUp,
  CreditCard,
  Smartphone,
  Mail,
  MessageSquare,
  Volume2,
  VolumeX,
  Eye,
  EyeOff
} from 'lucide-react';
import { format, isToday, isYesterday } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const NotificationCenter = ({ onClose }) => {
  const { user } = useAuth();
  const { transactions, budgets } = useData();
  const [notifications, setNotifications] = useState([]);
  const [notificationSettings, setNotificationSettings] = useState({
    budgetAlerts: true,
    billReminders: true,
    goalMilestones: true,
    weeklyReports: true,
    securityAlerts: true,
    pushEnabled: false,
    emailEnabled: true,
    soundEnabled: true,
    quietHours: { start: '22:00', end: '08:00' }
  });

  const [activeTab, setActiveTab] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);

  // Generate notifications based on financial data
  useEffect(() => {
    const generateNotifications = () => {
      const newNotifications = [];

      // Budget alerts
      budgets.forEach(budget => {
        const categoryTransactions = transactions.filter(t =>
          t.category === budget.category &&
          t.type === 'expense' &&
          new Date(t.date) >= new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        );

        const spent = categoryTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
        const utilization = (spent / budget.limit) * 100;

        if (utilization >= 90 && utilization < 100) {
          newNotifications.push({
            id: `budget-warning-${budget.category}`,
            type: 'budget',
            title: 'Budget Alert',
            message: `${budget.category} budget is ${utilization.toFixed(1)}% used this month`,
            timestamp: new Date().toISOString(),
            read: false,
            priority: 'medium',
            action: 'View Budget',
            actionUrl: '#/budget'
          });
        } else if (utilization >= 100) {
          newNotifications.push({
            id: `budget-over-${budget.category}`,
            type: 'budget',
            title: 'Budget Exceeded',
            message: `${budget.category} budget exceeded by $${(spent - budget.limit).toFixed(2)}`,
            timestamp: new Date().toISOString(),
            read: false,
            priority: 'high',
            action: 'Review Spending',
            actionUrl: '#/budget'
          });
        }
      });

      // Bill reminders (mock data)
      const upcomingBills = [
        {
          name: 'Electricity',
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          amount: 120
        },
        {
          name: 'Internet',
          dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          amount: 80
        }
      ];

      upcomingBills.forEach(bill => {
        const daysUntilDue = Math.ceil((new Date(bill.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
        if (daysUntilDue <= 3 && daysUntilDue > 0) {
          newNotifications.push({
            id: `bill-reminder-${bill.name}`,
            type: 'bill',
            title: 'Bill Due Soon',
            message: `${bill.name} bill of $${bill.amount} is due in ${daysUntilDue} day${daysUntilDue > 1 ? 's' : ''}`,
            timestamp: new Date().toISOString(),
            read: false,
            priority: 'high',
            action: 'Pay Bill',
            actionUrl: '#/bills'
          });
        }
      });

      // Goal milestones
      const goals = JSON.parse(localStorage.getItem(`financial_goals_${user?.id}`) || '[]');
      goals.forEach(goal => {
        const progress = (goal.currentAmount / goal.targetAmount) * 100;
        if (progress >= 75 && progress < 90) {
          newNotifications.push({
            id: `goal-milestone-${goal.id}`,
            type: 'goal',
            title: 'Goal Milestone',
            message: `${goal.name} is ${progress.toFixed(1)}% complete!`,
            timestamp: new Date().toISOString(),
            read: false,
            priority: 'medium',
            action: 'View Goal',
            actionUrl: '#/goals'
          });
        }
      });

      // Weekly spending summary
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const weeklySpending = transactions
        .filter(t => t.type === 'expense' && new Date(t.date) >= weekAgo)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      if (weeklySpending > 0) {
        newNotifications.push({
          id: 'weekly-summary',
          type: 'summary',
          title: 'Weekly Spending Summary',
          message: `You spent $${weeklySpending.toFixed(2)} this week. View detailed breakdown.`,
          timestamp: new Date().toISOString(),
          read: false,
          priority: 'low',
          action: 'View Report',
          actionUrl: '#/analytics'
        });
      }

      // Security alerts (mock)
      newNotifications.push({
        id: 'security-login',
        type: 'security',
        title: 'New Login Detected',
        message: 'New login from Chrome on Windows in New York, NY',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false,
        priority: 'high',
        action: 'Review Security',
        actionUrl: '#/security'
      });

      setNotifications(newNotifications);
      setUnreadCount(newNotifications.filter(n => !n.read).length);
    };

    generateNotifications();

    // Load notification settings
    const savedSettings = localStorage.getItem(`notification_settings_${user?.id}`);
    if (savedSettings) {
      setNotificationSettings(JSON.parse(savedSettings));
    }
  }, [transactions, budgets, user]);

  const markAsRead = (notificationId) => {
    setNotifications(prev => prev.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
    setUnreadCount(prev => Math.max(0, prev - (notifications.find(n => n.id === notificationId && !n.read) ? 1 : 0)));
  };

  const saveSettings = (newSettings) => {
    const updatedSettings = { ...notificationSettings, ...newSettings };
    setNotificationSettings(updatedSettings);
    localStorage.setItem(`notification_settings_${user?.id}`, JSON.stringify(updatedSettings));
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          saveSettings({ pushEnabled: true });
          alert('Push notifications enabled!');
        }
      } catch (error) {
        console.error('Notification permission error:', error);
      }
    }
  };

  const filteredNotifications = useMemo(() => {
    if (activeTab === 'all') return notifications;
    if (activeTab === 'unread') return notifications.filter(n => !n.read);
    return notifications.filter(n => n.type === activeTab);
  }, [notifications, activeTab]);

  const getNotificationIcon = (type, priority) => {
    const baseClasses = priority === 'high' ? 'text-red-500' : priority === 'medium' ? 'text-yellow-500' : 'text-blue-500';

    switch (type) {
      case 'budget': return <Target className={`w-5 h-5 ${baseClasses}`} />;
      case 'bill': return <DollarSign className={`w-5 h-5 ${baseClasses}`} />;
      case 'goal': return <TrendingUp className={`w-5 h-5 ${baseClasses}`} />;
      case 'security': return <AlertTriangle className={`w-5 h-5 ${baseClasses}`} />;
      case 'summary': return <Info className={`w-5 h-5 ${baseClasses}`} />;
      default: return <Bell className={`w-5 h-5 ${baseClasses}`} />;
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    if (isToday(date)) {
      return `Today at ${format(date, 'h:mm a')}`;
    } else if (isYesterday(date)) {
      return `Yesterday at ${format(date, 'h:mm a')}`;
    } else {
      return format(date, 'MMM d, h:mm a');
    }
  };

  const tabs = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: unreadCount },
    { id: 'budget', label: 'Budget', count: notifications.filter(n => n.type === 'budget').length },
    { id: 'bill', label: 'Bills', count: notifications.filter(n => n.type === 'bill').length },
    { id: 'goal', label: 'Goals', count: notifications.filter(n => n.type === 'goal').length },
    { id: 'security', label: 'Security', count: notifications.filter(n => n.type === 'security').length }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Notification Center
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                >
                  Mark all read
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mt-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto max-h-96">
          {filteredNotifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No notifications
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {activeTab === 'all' ? 'You\'re all caught up!' : `No ${activeTab} notifications at the moment.`}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                    !notification.read ? 'bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getNotificationIcon(notification.type, notification.priority)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                          {notification.title}
                        </h3>
                        <div className="flex items-center space-x-2 ml-2">
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTimestamp(notification.timestamp)}
                        </span>

                        <div className="flex items-center space-x-2">
                          {notification.action && (
                            <button
                              onClick={() => {
                                markAsRead(notification.id);
                                window.location.hash = notification.actionUrl;
                                onClose();
                              }}
                              className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
                            >
                              {notification.action}
                            </button>
                          )}
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Settings Panel */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Notification Settings
            </h3>
            <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Budget Alerts</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.budgetAlerts}
                    onChange={(e) => saveSettings({ budgetAlerts: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Bill Reminders</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.billReminders}
                    onChange={(e) => saveSettings({ billReminders: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Goal Milestones</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.goalMilestones}
                    onChange={(e) => saveSettings({ goalMilestones: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Weekly Reports</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.weeklyReports}
                    onChange={(e) => saveSettings({ weeklyReports: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Push Notifications</span>
                </div>
                <button
                  onClick={requestNotificationPermission}
                  disabled={notificationSettings.pushEnabled}
                  className={`px-3 py-1 text-xs rounded ${
                    notificationSettings.pushEnabled
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                      : 'bg-primary-600 hover:bg-primary-700 text-white'
                  }`}
                >
                  {notificationSettings.pushEnabled ? 'Enabled' : 'Enable'}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Email Notifications</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.emailEnabled}
                    onChange={(e) => saveSettings({ emailEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {notificationSettings.soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  )}
                  <span className="text-sm text-gray-700 dark:text-gray-300">Sound Alerts</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.soundEnabled}
                    onChange={(e) => saveSettings({ soundEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <EyeOff className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Quiet Hours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="time"
                    value={notificationSettings.quietHours.start}
                    onChange={(e) => saveSettings({
                      quietHours: { ...notificationSettings.quietHours, start: e.target.value }
                    })}
                    className="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                  />
                  <span className="text-xs text-gray-500">-</span>
                  <input
                    type="time"
                    value={notificationSettings.quietHours.end}
                    onChange={(e) => saveSettings({
                      quietHours: { ...notificationSettings.quietHours, end: e.target.value }
                    })}
                    className="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
