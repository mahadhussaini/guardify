import React, { useState, useMemo } from 'react';
import {
  Bell,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock,
  DollarSign,
  Calendar,
  CreditCard,
  Home,
  Zap,
  Phone,
  Wifi,
  Car,
  Heart,
  Shield,
  Settings,
  RefreshCw,
  Send,
  Eye,
  EyeOff,
  Filter,
  Download,
  Mail,
  Smartphone,
  AlertTriangle
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';


const BillReminders = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddBill, setShowAddBill] = useState(false);

  const [notificationSettings, setNotificationSettings] = useState({
    emailReminders: true,
    pushNotifications: true,
    reminderDays: 7,
    overdueAlerts: true
  });

  // Bill categories and types
  const billCategories = [
    { id: 'utilities', label: 'Utilities', icon: Zap, color: '#f59e0b', description: 'Electricity, gas, water' },
    { id: 'housing', label: 'Housing', icon: Home, color: '#0ea5e9', description: 'Rent, mortgage, insurance' },
    { id: 'communication', label: 'Communication', icon: Phone, color: '#8b5cf6', description: 'Phone, internet, TV' },
    { id: 'transportation', label: 'Transportation', icon: Car, color: '#ef4444', description: 'Car payment, insurance, fuel' },
    { id: 'insurance', label: 'Insurance', icon: Shield, color: '#22c55e', description: 'Health, auto, home insurance' },
    { id: 'credit_cards', label: 'Credit Cards', icon: CreditCard, color: '#ec4899', description: 'Credit card payments' },
    { id: 'subscriptions', label: 'Subscriptions', icon: Smartphone, color: '#06b6d4', description: 'Streaming, software, memberships' },
    { id: 'healthcare', label: 'Healthcare', icon: Heart, color: '#84cc16', description: 'Medical bills, prescriptions' },
    { id: 'other', label: 'Other', icon: DollarSign, color: '#64748b', description: 'Miscellaneous bills' }
  ];

  // Sample bills data (in a real app, this would come from an API or database)
  const [bills, setBills] = useState([
    {
      id: '1',
      name: 'Electricity Bill',
      category: 'utilities',
      amount: 125.50,
      dueDate: '2024-01-15',
      paymentDate: null,
      status: 'pending',
      recurring: true,
      frequency: 'monthly',
      autoPay: false,
      reminderSent: false,
      lastReminder: null,
      paymentMethod: 'Bank Transfer',
      accountNumber: '****1234',
      notes: 'Pacific Gas & Electric',
      createdDate: '2023-01-01'
    },
    {
      id: '2',
      name: 'Rent Payment',
      category: 'housing',
      amount: 2500.00,
      dueDate: '2024-01-01',
      paymentDate: '2024-01-01',
      status: 'paid',
      recurring: true,
      frequency: 'monthly',
      autoPay: true,
      reminderSent: false,
      lastReminder: null,
      paymentMethod: 'Auto Debit',
      accountNumber: '****5678',
      notes: 'Monthly apartment rent',
      createdDate: '2023-01-01'
    }
  ]);

  // Calculate bill analytics
  const billAnalytics = useMemo(() => {
    const now = new Date();
    const upcomingBills = bills.filter(bill =>
      new Date(bill.dueDate) > now &&
      differenceInDays(new Date(bill.dueDate), now) <= 30 &&
      bill.status === 'pending'
    );

    const overdueBills = bills.filter(bill =>
      new Date(bill.dueDate) < now && bill.status === 'pending'
    );

    const totalPendingAmount = bills
      .filter(bill => bill.status === 'pending')
      .reduce((sum, bill) => sum + bill.amount, 0);

    const monthlyRecurringAmount = bills
      .filter(bill => bill.recurring && bill.frequency === 'monthly')
      .reduce((sum, bill) => sum + bill.amount, 0);

    return {
      totalBills: bills.length,
      upcomingBills: upcomingBills.length,
      overdueBills: overdueBills.length,
      totalPendingAmount,
      monthlyRecurringAmount,
      upcomingBillsList: upcomingBills,
      overdueBillsList: overdueBills
    };
  }, [bills]);

  const markAsPaid = (billId) => {
    setBills(bills.map(bill =>
      bill.id === billId ? {
        ...bill,
        status: 'paid',
        paymentDate: new Date().toISOString().split('T')[0]
      } : bill
    ));
  };

  const deleteBill = (id) => {
    setBills(bills.filter(bill => bill.id !== id));
  };

  const getBillStatusColor = (status, dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const daysUntilDue = differenceInDays(due, now);

    if (status === 'paid') return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200';
    if (status === 'overdue' || daysUntilDue < 0) return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200';
    if (daysUntilDue <= 3) return 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200';
    if (daysUntilDue <= 7) return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200';
    return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  };

  const getBillStatusIcon = (status, dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const daysUntilDue = differenceInDays(due, now);

    if (status === 'paid') return CheckCircle;
    if (status === 'overdue' || daysUntilDue < 0) return AlertTriangle;
    if (daysUntilDue <= 3) return AlertCircle;
    return Clock;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Bell className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Bill Reminders
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Never miss a payment with automated bill tracking
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowAddBill(true)}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Bill</span>
          </button>
        </div>
      </div>

      {/* Bill Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Bills</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {billAnalytics.totalBills}
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Amount</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                ${billAnalytics.totalPendingAmount.toLocaleString()}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span className="text-red-600 dark:text-red-400 font-medium">
              {billAnalytics.overdueBills} overdue
            </span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Recurring</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${billAnalytics.monthlyRecurringAmount.toLocaleString()}
              </p>
            </div>
            <RefreshCw className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming (30 days)</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {billAnalytics.upcomingBills}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: Bell },
            { id: 'upcoming', label: 'Upcoming', icon: Clock },
            { id: 'paid', label: 'Paid', icon: CheckCircle },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Bills List */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                All Bills
              </h2>
            </div>

            <div className="space-y-4">
              {bills.map((bill) => {
                const categoryInfo = billCategories.find(c => c.id === bill.category);
                const Icon = categoryInfo?.icon || DollarSign;
                const StatusIcon = getBillStatusIcon(bill.status, bill.dueDate);
                const statusColor = getBillStatusColor(bill.status, bill.dueDate);
                const daysUntilDue = differenceInDays(new Date(bill.dueDate), new Date());

                return (
                  <div key={bill.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${bill.status === 'paid' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
                          <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </div>

                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                            {bill.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {categoryInfo?.label || bill.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                            ${bill.amount.toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Due: {format(new Date(bill.dueDate), 'MMM dd, yyyy')}
                          </p>
                        </div>

                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                          <div className="flex items-center space-x-1">
                            <StatusIcon className="w-3 h-3" />
                            <span>
                              {bill.status === 'paid' ? 'Paid' :
                               bill.status === 'overdue' ? 'Overdue' :
                               daysUntilDue < 0 ? 'Overdue' :
                               daysUntilDue === 0 ? 'Due Today' :
                               daysUntilDue === 1 ? 'Due Tomorrow' :
                               `${daysUntilDue} days`}
                            </span>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          {bill.status !== 'paid' && (
                            <button
                              onClick={() => markAsPaid(bill.id)}
                              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                              title="Mark as Paid"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}



                          <button
                            onClick={() => deleteBill(bill.id)}
                            className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                            title="Delete Bill"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Tab */}
      {activeTab === 'upcoming' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Upcoming Bills
            </h2>

            {billAnalytics.upcomingBillsList.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No Upcoming Bills
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  All your bills are up to date!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {billAnalytics.upcomingBillsList.map((bill) => {
                  const categoryInfo = billCategories.find(c => c.id === bill.category);
                  const Icon = categoryInfo?.icon || DollarSign;
                  const daysUntilDue = differenceInDays(new Date(bill.dueDate), new Date());

                  return (
                    <div key={bill.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                            <Icon className="w-5 h-5 text-primary-600" />
                          </div>

                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {bill.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {categoryInfo?.label || bill.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                              ${bill.amount.toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {daysUntilDue === 0 ? 'Due Today' :
                               daysUntilDue === 1 ? 'Due Tomorrow' :
                               `${daysUntilDue} days left`}
                            </p>
                          </div>

                          <button
                            onClick={() => markAsPaid(bill.id)}
                            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm"
                          >
                            Mark Paid
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Paid Tab */}
      {activeTab === 'paid' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Paid Bills
            </h2>

            {bills.filter(bill => bill.status === 'paid').length === 0 ? (
              <div className="text-center py-12">
                <DollarSign className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No Paid Bills
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Paid bills will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {bills.filter(bill => bill.status === 'paid').map((bill) => {
                  const categoryInfo = billCategories.find(c => c.id === bill.category);
                  const Icon = categoryInfo?.icon || DollarSign;

                  return (
                    <div key={bill.id} className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                            <Icon className="w-5 h-5 text-green-600" />
                          </div>

                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {bill.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {categoryInfo?.label || bill.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600 dark:text-green-400">
                              ${bill.amount.toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Paid on {format(new Date(bill.paymentDate), 'MMM dd, yyyy')}
                            </p>
                          </div>

                          <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">Paid</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Notification Settings
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Reminder Preferences
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Email Reminders</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive bill reminders via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailReminders}
                        onChange={(e) => setNotificationSettings({
                          ...notificationSettings,
                          emailReminders: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Push Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive push notifications for due bills</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.pushNotifications}
                        onChange={(e) => setNotificationSettings({
                          ...notificationSettings,
                          pushNotifications: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Overdue Alerts</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Get notified about overdue bills</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.overdueAlerts}
                        onChange={(e) => setNotificationSettings({
                          ...notificationSettings,
                          overdueAlerts: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Reminder Timing
                </h3>
                <div className="max-w-xs">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Days before due date
                  </label>
                  <select
                    value={notificationSettings.reminderDays}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      reminderDays: parseInt(e.target.value)
                    })}
                    className="input-field"
                  >
                    <option value={1}>1 day</option>
                    <option value={3}>3 days</option>
                    <option value={7}>7 days</option>
                    <option value={14}>14 days</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Bill Modal */}
      {showAddBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Add Bill
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bill Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Electricity Bill"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select className="input-field">
                  {billCategories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="input-field"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddBill(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Add bill logic would go here
                  setShowAddBill(false);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                Add Bill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillReminders;