import React, { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Settings,
  Fingerprint,
  Mail,
  Clock,
  Globe
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const SecuritySettings = () => {
  const { user } = useAuth();
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    biometricEnabled: false,
    loginNotifications: true,
    sessionTimeout: 30, // minutes
    passwordLastChanged: new Date().toISOString(),
    trustedDevices: [],
    securityQuestions: [],
    loginHistory: []
  });

  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    // Check for biometric availability
    checkBiometricSupport();

    // Load security settings from localStorage
    const savedSettings = localStorage.getItem(`security_settings_${user?.id}`);
    if (savedSettings) {
      setSecuritySettings(JSON.parse(savedSettings));
    }
  }, [user]);

  const checkBiometricSupport = async () => {
    if ('credentials' in navigator) {
      try {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        setBiometricAvailable(available);
      } catch (error) {
        console.log('Biometric check failed:', error);
      }
    }
  };

  const saveSecuritySettings = (newSettings) => {
    const updatedSettings = { ...securitySettings, ...newSettings };
    setSecuritySettings(updatedSettings);
    localStorage.setItem(`security_settings_${user?.id}`, JSON.stringify(updatedSettings));
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }

    // In a real app, this would make an API call
    saveSecuritySettings({
      passwordLastChanged: new Date().toISOString()
    });

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordChange(false);
    alert('Password changed successfully!');
  };

  const toggleTwoFactor = async () => {
    if (!securitySettings.twoFactorEnabled) {
      // Generate QR code for 2FA setup
      setShowTwoFactorSetup(true);
    } else {
      // Disable 2FA
      saveSecuritySettings({ twoFactorEnabled: false });
      alert('Two-factor authentication disabled');
    }
  };

  const verifyTwoFactorSetup = () => {
    if (twoFactorCode.length === 6) {
      saveSecuritySettings({ twoFactorEnabled: true });
      setShowTwoFactorSetup(false);
      setTwoFactorCode('');
      alert('Two-factor authentication enabled successfully!');
    } else {
      alert('Please enter a valid 6-digit code');
    }
  };

  const toggleBiometric = async () => {
    if (!securitySettings.biometricEnabled) {
      try {
        // In a real app, this would register biometric credentials
        saveSecuritySettings({ biometricEnabled: true });
        alert('Biometric authentication enabled');
      } catch {
        alert('Failed to enable biometric authentication');
      }
    } else {
      saveSecuritySettings({ biometricEnabled: false });
      alert('Biometric authentication disabled');
    }
  };

  const generateRecoveryCodes = () => {
    const codes = [];
    for (let i = 0; i < 10; i++) {
      codes.push(Math.random().toString(36).substring(2, 10).toUpperCase());
    }
    alert(`Recovery Codes:\n${codes.join('\n')}\n\nSave these codes in a safe place!`);
  };

  const trustedDevices = [
    {
      id: '1',
      name: 'iPhone 15 Pro',
      location: 'New York, NY',
      lastActive: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
      current: true
    },
    {
      id: '2',
      name: 'MacBook Pro',
      location: 'New York, NY',
      lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      current: false
    }
  ];

  const loginHistory = [
    {
      id: '1',
      device: 'iPhone 15 Pro',
      location: 'New York, NY',
      ip: '192.168.1.100',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      status: 'success'
    },
    {
      id: '2',
      device: 'Chrome on Windows',
      location: 'Unknown',
      ip: '10.0.0.1',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      status: 'success'
    },
    {
      id: '3',
      device: 'Unknown Device',
      location: 'Unknown',
      ip: '203.0.113.1',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      status: 'failed'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Shield className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Security Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your account security and privacy settings
          </p>
        </div>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Security Score</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {securitySettings.twoFactorEnabled && securitySettings.biometricEnabled ? '95%' :
                 securitySettings.twoFactorEnabled ? '80%' :
                 securitySettings.biometricEnabled ? '75%' : '60%'}
              </p>
            </div>
            <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {securitySettings.twoFactorEnabled && securitySettings.biometricEnabled ? 'Excellent' :
             securitySettings.twoFactorEnabled ? 'Good' : 'Needs improvement'}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Sessions</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {trustedDevices.filter(d => d.current).length}
              </p>
            </div>
            <Smartphone className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">2FA Status</p>
              <p className={`text-2xl font-bold ${
                securitySettings.twoFactorEnabled ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {securitySettings.twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </p>
            </div>
            {securitySettings.twoFactorEnabled ? (
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
            )}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Password Change</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Math.floor((Date.now() - new Date(securitySettings.passwordLastChanged)) / (1000 * 60 * 60 * 24))}d ago
              </p>
            </div>
            <Clock className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* Authentication Methods */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Authentication Methods
        </h2>

        <div className="space-y-6">
          {/* Password Change */}
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Lock className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Password</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Last changed {Math.floor((Date.now() - new Date(securitySettings.passwordLastChanged)) / (1000 * 60 * 60 * 24))} days ago
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPasswordChange(!showPasswordChange)}
                className="btn-primary"
              >
                Change Password
              </button>
            </div>

            {showPasswordChange && (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="input-field"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button onClick={handlePasswordChange} className="btn-primary">
                    Update Password
                  </button>
                  <button
                    onClick={() => setShowPasswordChange(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Two-Factor Authentication */}
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Key className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Add an extra layer of security to your account
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {securitySettings.twoFactorEnabled ? (
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-sm rounded-full">
                    Enabled
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 text-sm rounded-full">
                    Disabled
                  </span>
                )}
                <button
                  onClick={toggleTwoFactor}
                  className={securitySettings.twoFactorEnabled ? 'btn-secondary' : 'btn-primary'}
                >
                  {securitySettings.twoFactorEnabled ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            {showTwoFactorSetup && (
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">
                  Set up Two-Factor Authentication
                </h4>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-white dark:bg-gray-800 mx-auto rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
                      <Smartphone className="w-12 h-12 text-gray-400" />
                    </div>
                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-2">
                      Scan this QR code with your authenticator app
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                      Enter 6-digit code
                    </label>
                    <input
                      type="text"
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="input-field text-center text-2xl tracking-widest"
                      placeholder="000000"
                      maxLength="6"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <button onClick={verifyTwoFactorSetup} className="btn-primary flex-1">
                      Verify & Enable
                    </button>
                    <button
                      onClick={() => setShowTwoFactorSetup(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Biometric Authentication */}
          {biometricAvailable && (
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Fingerprint className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Biometric Authentication</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Use fingerprint or face recognition to log in
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {securitySettings.biometricEnabled ? (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-sm rounded-full">
                      Enabled
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm rounded-full">
                      Available
                    </span>
                  )}
                  <button
                    onClick={toggleBiometric}
                    className={securitySettings.biometricEnabled ? 'btn-secondary' : 'btn-primary'}
                  >
                    {securitySettings.biometricEnabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Privacy & Notifications */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Privacy & Notifications
        </h2>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Login Notifications</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get notified when someone logs into your account
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.loginNotifications}
                onChange={(e) => saveSecuritySettings({ loginNotifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Session Timeout</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Automatically log out after period of inactivity
              </p>
            </div>
            <select
              value={securitySettings.sessionTimeout}
              onChange={(e) => saveSecuritySettings({ sessionTimeout: parseInt(e.target.value) })}
              className="input-field w-32"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="240">4 hours</option>
              <option value="0">Never</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recovery Options */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Recovery Options
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <Key className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recovery Codes</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Generate backup codes for account recovery
                </p>
              </div>
            </div>
            <button onClick={generateRecoveryCodes} className="btn-secondary">
              Generate Codes
            </button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recovery Email</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {user?.email} • Verified
                </p>
              </div>
            </div>
            <button className="btn-secondary">
              Change Email
            </button>
          </div>
        </div>
      </div>

      {/* Trusted Devices */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Trusted Devices
        </h2>

        <div className="space-y-4">
          {trustedDevices.map((device) => (
            <div key={device.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {device.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {device.location} • Last active {new Date(device.lastActive).toLocaleString()}
                  </p>
                </div>
                {device.current && (
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-xs rounded-full">
                    Current
                  </span>
                )}
              </div>
              {!device.current && (
                <button className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm">
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Recent Login Activity
        </h2>

        <div className="space-y-4">
          {loginHistory.map((login) => (
            <div key={login.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  login.status === 'success'
                    ? 'bg-green-100 dark:bg-green-900/20'
                    : 'bg-red-100 dark:bg-red-900/20'
                }`}>
                  {login.status === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {login.device}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {login.location} • {login.ip} • {new Date(login.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                login.status === 'success'
                  ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                  : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200'
              }`}>
                {login.status === 'success' ? 'Success' : 'Failed'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
