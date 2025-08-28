import React, { useState, useEffect, useMemo } from 'react';
import {
  Cloud,
  CloudUpload,
  CloudDownload,
  HardDrive,
  Shield,
  Lock,
  Unlock,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Settings,
  Clock,
  Database,
  Wifi,
  WifiOff
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const DataBackup = () => {
  const { user } = useAuth();
  const { transactions, budgets } = useData();

  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupFrequency: 'daily', // daily, weekly, monthly
    encryptBackups: true,
    cloudStorage: true,
    localStorage: true,
    maxBackups: 10,
    retentionPeriod: 90 // days
  });

  const [backups, setBackups] = useState([
    {
      id: '1',
      name: 'Daily Backup - Auto',
      type: 'auto',
      location: 'cloud',
      size: '2.4 MB',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      encrypted: true,
      status: 'completed'
    },
    {
      id: '2',
      name: 'Weekly Backup - Manual',
      type: 'manual',
      location: 'local',
      size: '2.1 MB',
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
      encrypted: false,
      status: 'completed'
    },
    {
      id: '3',
      name: 'Monthly Backup - Auto',
      type: 'auto',
      location: 'cloud',
      size: '3.2 MB',
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
      encrypted: true,
      status: 'completed'
    }
  ]);

  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [selectedBackup] = useState(null);


  const [showBackupModal, setShowBackupModal] = useState(false);
  const [backupName, setBackupName] = useState('');
  const [backupLocation, setBackupLocation] = useState('cloud');

  // Calculate data statistics
  const dataStats = useMemo(() => {
    const totalTransactions = transactions.length;
    const totalBudgets = budgets.length;
    const oldestTransaction = transactions.length > 0
      ? new Date(Math.min(...transactions.map(t => new Date(t.date))))
      : null;
    const newestTransaction = transactions.length > 0
      ? new Date(Math.max(...transactions.map(t => new Date(t.date))))
      : null;

    // Estimate data size
    const estimatedSize = (totalTransactions * 0.5 + totalBudgets * 0.2) / 1024; // KB

    return {
      totalTransactions,
      totalBudgets,
      oldestTransaction,
      newestTransaction,
      estimatedSize: estimatedSize.toFixed(2)
    };
  }, [transactions, budgets]);

  // Mock cloud storage status
  const [cloudStatus, setCloudStatus] = useState({
    connected: true,
    lastSync: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    storageUsed: '45.2 MB',
    storageLimit: '1 GB',
    syncInProgress: false
  });

  const handleCreateBackup = async () => {
    if (!backupName.trim()) {
      alert('Please enter a backup name');
      return;
    }

    setIsBackingUp(true);

    try {
      // Simulate backup creation
      await new Promise(resolve => setTimeout(resolve, 3000));

      const newBackup = {
        id: Date.now().toString(),
        name: backupName,
        type: 'manual',
        location: backupLocation,
        size: `${dataStats.estimatedSize} KB`,
        createdAt: new Date().toISOString(),
        encrypted: backupSettings.encryptBackups,
        status: 'completed'
      };

      setBackups(prev => [newBackup, ...prev]);
      setBackupName('');
      setShowBackupModal(false);

      alert('Backup created successfully!');
    } catch {
      alert('Failed to create backup. Please try again.');
    } finally {
      setIsBackingUp(false);
    }
  };

  const handleRestoreBackup = async (backupId) => {
    setIsRestoring(true);

    try {
      // Simulate restore process
      await new Promise(resolve => setTimeout(resolve, 5000));

      const backup = backups.find(b => b.id === backupId);
      alert(`Successfully restored from backup: ${backup.name}`);

      // In a real app, this would restore the data
      // For demo purposes, we'll just show a success message
    } catch {
      alert('Failed to restore backup. Please try again.');
    } finally {
      setIsRestoring(false);
    }
  };

  const handleDeleteBackup = (backupId) => {
    if (window.confirm('Are you sure you want to delete this backup? This action cannot be undone.')) {
      setBackups(prev => prev.filter(b => b.id !== backupId));
    }
  };

  const handleDownloadBackup = (backup) => {
    // In a real app, this would download the actual backup file
    const data = {
      transactions,
      budgets,
      backupInfo: backup,
      exportedAt: new Date().toISOString(),
      user: user?.name
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${backup.name.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const saveBackupSettings = (newSettings) => {
    const updatedSettings = { ...backupSettings, ...newSettings };
    setBackupSettings(updatedSettings);
    localStorage.setItem(`backup_settings_${user?.id}`, JSON.stringify(updatedSettings));
  };

  const syncToCloud = async () => {
    if (!cloudStatus.connected) return;

    setCloudStatus(prev => ({ ...prev, syncInProgress: true }));

    try {
      // Simulate cloud sync
      await new Promise(resolve => setTimeout(resolve, 2000));
      setCloudStatus(prev => ({
        ...prev,
        lastSync: new Date().toISOString(),
        syncInProgress: false
      }));
      alert('Data synced to cloud successfully!');
    } catch {
      setCloudStatus(prev => ({ ...prev, syncInProgress: false }));
      alert('Failed to sync to cloud. Please try again.');
    }
  };

  // Load backup settings on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem(`backup_settings_${user?.id}`);
    if (savedSettings) {
      setBackupSettings(JSON.parse(savedSettings));
    }
  }, [user]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Cloud className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Data Backup & Recovery
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Secure your financial data with automated backups and easy recovery
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowBackupModal(true)}
            className="btn-primary"
          >
            <CloudUpload className="w-4 h-4 mr-2" />
            Create Backup
          </button>
          <button
            onClick={syncToCloud}
            disabled={!cloudStatus.connected || cloudStatus.syncInProgress}
            className="btn-secondary"
          >
            {cloudStatus.syncInProgress ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Cloud className="w-4 h-4 mr-2" />
            )}
            {cloudStatus.syncInProgress ? 'Syncing...' : 'Sync to Cloud'}
          </button>
        </div>
      </div>

      {/* Data Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {dataStats.totalTransactions}
              </p>
            </div>
            <Database className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Budgets</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {dataStats.totalBudgets}
              </p>
            </div>
            <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Data Size</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {dataStats.estimatedSize} KB
              </p>
            </div>
            <HardDrive className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Backups Created</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {backups.length}
              </p>
            </div>
            <Cloud className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </div>

      {/* Cloud Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          {cloudStatus.connected ? <Wifi className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" /> : <WifiOff className="w-6 h-6 text-red-600 dark:text-red-400 mr-2" />}
          Cloud Storage Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${cloudStatus.connected ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              {cloudStatus.connected ? (
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                {cloudStatus.connected ? 'Connected' : 'Disconnected'}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Last sync: {cloudStatus.connected ? formatDistanceToNow(new Date(cloudStatus.lastSync), { addSuffix: true }) : 'Never'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">Storage Used</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {cloudStatus.storageUsed} of {cloudStatus.storageLimit}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">Security</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                End-to-end encrypted
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Backup Modal */}
      {showBackupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Create New Backup
                </h2>
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Backup Name
                  </label>
                  <input
                    type="text"
                    value={backupName}
                    onChange={(e) => setBackupName(e.target.value)}
                    className="input-field"
                    placeholder="e.g., Monthly Backup - January 2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Storage Location
                  </label>
                  <select
                    value={backupLocation}
                    onChange={(e) => setBackupLocation(e.target.value)}
                    className="input-field"
                  >
                    <option value="cloud">Cloud Storage</option>
                    <option value="local">Local Storage</option>
                  </select>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Backup Summary</h3>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <p>• {dataStats.totalTransactions} transactions</p>
                    <p>• {dataStats.totalBudgets} budgets</p>
                    <p>• Estimated size: {dataStats.estimatedSize} KB</p>
                    <p>• {backupSettings.encryptBackups ? 'Encrypted' : 'Unencrypted'}</p>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowBackupModal(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateBackup}
                    disabled={isBackingUp}
                    className="btn-primary flex-1"
                  >
                    {isBackingUp ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <CloudUpload className="w-4 h-4 mr-2" />
                        Create Backup
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backup History */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Backup History ({backups.length})
        </h2>

        {backups.length === 0 ? (
          <div className="text-center py-12">
            <Cloud className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No backups yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Create your first backup to secure your financial data.
            </p>
            <button
              onClick={() => setShowBackupModal(true)}
              className="btn-primary"
            >
              Create Backup
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {backups.map((backup) => (
              <div key={backup.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    backup.location === 'cloud' ? 'bg-blue-100 dark:bg-blue-900/20' : 'bg-green-100 dark:bg-green-900/20'
                  }`}>
                    {backup.location === 'cloud' ? (
                      <Cloud className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <HardDrive className="w-6 h-6 text-green-600 dark:text-green-400" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        {backup.name}
                      </h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        backup.type === 'auto' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200' : 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                      }`}>
                        {backup.type}
                      </span>
                      {backup.encrypted && (
                        <Lock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      )}
                    </div>

                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <span>{backup.size}</span>
                      <span>•</span>
                      <span>{backup.location}</span>
                      <span>•</span>
                      <span>{format(new Date(backup.createdAt), 'MMM dd, yyyy')}</span>
                      <span>•</span>
                      <span>{formatDistanceToNow(new Date(backup.createdAt), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDownloadBackup(backup)}
                    className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    title="Download backup"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleRestoreBackup(backup.id)}
                    disabled={isRestoring}
                    className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    title="Restore from backup"
                  >
                    {isRestoring && selectedBackup === backup.id ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <CloudDownload className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    onClick={() => handleDeleteBackup(backup.id)}
                    className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    title="Delete backup"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Backup Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Settings className="w-6 h-6 text-gray-600 dark:text-gray-400 mr-2" />
          Backup Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Auto Backup</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={backupSettings.autoBackup}
                  onChange={(e) => saveBackupSettings({ autoBackup: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Backup Frequency
              </label>
              <select
                value={backupSettings.backupFrequency}
                onChange={(e) => saveBackupSettings({ backupFrequency: e.target.value })}
                className="input-field"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum Backups
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={backupSettings.maxBackups}
                onChange={(e) => saveBackupSettings({ maxBackups: parseInt(e.target.value) })}
                className="input-field"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Encrypt Backups</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={backupSettings.encryptBackups}
                  onChange={(e) => saveBackupSettings({ encryptBackups: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Cloud Storage</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={backupSettings.cloudStorage}
                  onChange={(e) => saveBackupSettings({ cloudStorage: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Retention Period (days)
              </label>
              <input
                type="number"
                min="7"
                max="365"
                value={backupSettings.retentionPeriod}
                onChange={(e) => saveBackupSettings({ retentionPeriod: parseInt(e.target.value) })}
                className="input-field"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Data Recovery Options */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Data Recovery Options
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
            <CloudDownload className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Cloud Restore</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Restore from your cloud backups with one click
            </p>
            <button className="btn-secondary w-full">
              Restore from Cloud
            </button>
          </div>

          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
            <Upload className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Import Backup</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Import data from a backup file on your device
            </p>
            <button className="btn-secondary w-full">
              Import File
            </button>
          </div>

          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
            <RefreshCw className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Reset Data</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Clear all data and start fresh (irreversible)
            </p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors w-full">
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataBackup;
