import React, { useState, useMemo } from 'react';
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Phone,
  Mail,
  RefreshCw,
  TrendingUp,
  Home,
  Car,
  Heart,
  Briefcase
} from 'lucide-react';
import { format, addMonths, addYears, differenceInDays, isBefore } from 'date-fns';

const InsuranceManagement = () => {
  const [policies, setPolicies] = useState([
    {
      id: '1',
      name: 'Auto Insurance',
      provider: 'Geico',
      type: 'auto',
      policyNumber: 'AUTO-123456789',
      coverage: 500000,
      premium: 120,
      paymentFrequency: 'monthly',
      renewalDate: addMonths(new Date(), 2).toISOString(),
      effectiveDate: new Date().toISOString(),
      deductible: 500,
      contact: {
        phone: '(800) 123-4567',
        email: 'claims@geico.com',
        website: 'https://www.geico.com'
      },
      notes: 'Full coverage with comprehensive and collision'
    },
    {
      id: '2',
      name: 'Home Insurance',
      provider: 'State Farm',
      type: 'home',
      policyNumber: 'HOME-987654321',
      coverage: 350000,
      premium: 85,
      paymentFrequency: 'monthly',
      renewalDate: addMonths(new Date(), 1).toISOString(),
      effectiveDate: new Date().toISOString(),
      deductible: 1000,
      contact: {
        phone: '(800) 234-5678',
        email: 'support@statefarm.com',
        website: 'https://www.statefarm.com'
      },
      notes: 'Homeowners policy with flood coverage'
    },
    {
      id: '3',
      name: 'Health Insurance',
      provider: 'Blue Cross',
      type: 'health',
      policyNumber: 'HLTH-456789123',
      coverage: 1000000,
      premium: 450,
      paymentFrequency: 'monthly',
      renewalDate: addMonths(new Date(), 3).toISOString(),
      effectiveDate: new Date().toISOString(),
      deductible: 2500,
      contact: {
        phone: '(800) 345-6789',
        email: 'member@bluecross.com',
        website: 'https://www.bluecross.com'
      },
      notes: 'PPO plan with prescription coverage'
    },
    {
      id: '4',
      name: 'Life Insurance',
      provider: 'MetLife',
      type: 'life',
      policyNumber: 'LIFE-789123456',
      coverage: 250000,
      premium: 65,
      paymentFrequency: 'monthly',
      renewalDate: addYears(new Date(), 1).toISOString(),
      effectiveDate: new Date().toISOString(),
      deductible: 0,
      contact: {
        phone: '(800) 456-7890',
        email: 'service@metlife.com',
        website: 'https://www.metlife.com'
      },
      notes: 'Term life insurance, 20-year term'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    type: 'auto',
    policyNumber: '',
    coverage: '',
    premium: '',
    paymentFrequency: 'monthly',
    renewalDate: '',
    effectiveDate: '',
    deductible: '',
    contact: {
      phone: '',
      email: '',
      website: ''
    },
    notes: ''
  });

  // Calculate policy analytics
  const policyAnalytics = useMemo(() => {
    const totalPremiums = policies.reduce((sum, policy) => sum + policy.premium, 0);
    const monthlyPremiums = policies
      .filter(p => p.paymentFrequency === 'monthly')
      .reduce((sum, policy) => sum + policy.premium, 0);
    const annualPremiums = policies
      .filter(p => p.paymentFrequency === 'annual')
      .reduce((sum, policy) => sum + policy.premium, 0);

    const totalCoverage = policies.reduce((sum, policy) => sum + policy.coverage, 0);

    const upcomingRenewals = policies.filter(policy => {
      const daysUntilRenewal = differenceInDays(new Date(policy.renewalDate), new Date());
      return daysUntilRenewal <= 30 && daysUntilRenewal > 0;
    });

    const expiredPolicies = policies.filter(policy =>
      isBefore(new Date(policy.renewalDate), new Date())
    );

    const policiesByType = policies.reduce((acc, policy) => {
      acc[policy.type] = (acc[policy.type] || 0) + 1;
      return acc;
    }, {});

    return {
      totalPolicies: policies.length,
      totalPremiums,
      monthlyPremiums,
      annualPremiums,
      totalCoverage,
      upcomingRenewals,
      expiredPolicies,
      policiesByType
    };
  }, [policies]);

  const handleAddPolicy = () => {
    if (!formData.name || !formData.provider || !formData.premium) {
      alert('Please fill in all required fields');
      return;
    }

    const newPolicy = {
      id: Date.now().toString(),
      ...formData,
      coverage: parseFloat(formData.coverage) || 0,
      premium: parseFloat(formData.premium),
      deductible: parseFloat(formData.deductible) || 0
    };

    setPolicies(prev => [...prev, newPolicy]);
    resetForm();
    setShowAddForm(false);
  };

  const handleEditPolicy = (policy) => {
    setEditingPolicy(policy);
    setFormData({
      ...policy,
      coverage: policy.coverage.toString(),
      premium: policy.premium.toString(),
      deductible: policy.deductible.toString()
    });
    setShowAddForm(true);
  };

  const handleUpdatePolicy = () => {
    if (!editingPolicy) return;

    setPolicies(prev => prev.map(policy =>
      policy.id === editingPolicy.id
        ? {
            ...policy,
            ...formData,
            coverage: parseFloat(formData.coverage) || 0,
            premium: parseFloat(formData.premium),
            deductible: parseFloat(formData.deductible) || 0
          }
        : policy
    ));

    setEditingPolicy(null);
    resetForm();
    setShowAddForm(false);
  };

  const handleDeletePolicy = (id) => {
    if (window.confirm('Are you sure you want to delete this insurance policy?')) {
      setPolicies(prev => prev.filter(policy => policy.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      provider: '',
      type: 'auto',
      policyNumber: '',
      coverage: '',
      premium: '',
      paymentFrequency: 'monthly',
      renewalDate: '',
      effectiveDate: '',
      deductible: '',
      contact: {
        phone: '',
        email: '',
        website: ''
      },
      notes: ''
    });
  };

  const getPolicyStatus = (policy) => {
    const daysUntilRenewal = differenceInDays(new Date(policy.renewalDate), new Date());

    if (daysUntilRenewal < 0) {
      return { status: 'expired', color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/20' };
    } else if (daysUntilRenewal <= 30) {
      return { status: 'renewal_due', color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/20' };
    } else if (daysUntilRenewal <= 60) {
      return { status: 'upcoming', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' };
    } else {
      return { status: 'active', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' };
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'auto': return Car;
      case 'home': return Home;
      case 'health': return Heart;
      case 'life': return Shield;
      case 'business': return Briefcase;
      default: return Shield;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Shield className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Insurance Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track policies, renewals, and manage your insurance coverage
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Policy</span>
        </button>
      </div>

      {/* Insurance Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Policies</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {policyAnalytics.totalPolicies}
              </p>
            </div>
            <Shield className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Premiums</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${policyAnalytics.monthlyPremiums.toFixed(2)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Coverage</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${(policyAnalytics.totalCoverage / 1000000).toFixed(1)}M
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Renewals Due</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {policyAnalytics.upcomingRenewals.length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Alerts */}
      {policyAnalytics.upcomingRenewals.length > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900 dark:text-yellow-100">
                Upcoming Renewals
              </h3>
              <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-1">
                {policyAnalytics.upcomingRenewals.length} insurance polic{policyAnalytics.upcomingRenewals.length > 1 ? 'ies' : 'y'} need renewal attention.
                {policyAnalytics.expiredPolicies.length > 0 && ` ${policyAnalytics.expiredPolicies.length} polic${policyAnalytics.expiredPolicies.length > 1 ? 'ies have' : 'y has'} expired.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Policy Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {editingPolicy ? 'Edit Insurance Policy' : 'Add Insurance Policy'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingPolicy(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Policy Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="input-field"
                      placeholder="e.g., Auto Insurance"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Insurance Provider *
                    </label>
                    <input
                      type="text"
                      value={formData.provider}
                      onChange={(e) => setFormData(prev => ({ ...prev, provider: e.target.value }))}
                      className="input-field"
                      placeholder="e.g., Geico"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="input-field"
                    >
                      <option value="auto">Auto</option>
                      <option value="home">Home</option>
                      <option value="health">Health</option>
                      <option value="life">Life</option>
                      <option value="business">Business</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Policy Number
                    </label>
                    <input
                      type="text"
                      value={formData.policyNumber}
                      onChange={(e) => setFormData(prev => ({ ...prev, policyNumber: e.target.value }))}
                      className="input-field"
                      placeholder="AUTO-123456789"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Payment Frequency
                    </label>
                    <select
                      value={formData.paymentFrequency}
                      onChange={(e) => setFormData(prev => ({ ...prev, paymentFrequency: e.target.value }))}
                      className="input-field"
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="annual">Annual</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Coverage Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        $
                      </span>
                      <input
                        type="number"
                        value={formData.coverage}
                        onChange={(e) => setFormData(prev => ({ ...prev, coverage: e.target.value }))}
                        className="input-field pl-8"
                        placeholder="500000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Monthly Premium *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        $
                      </span>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.premium}
                        onChange={(e) => setFormData(prev => ({ ...prev, premium: e.target.value }))}
                        className="input-field pl-8"
                        placeholder="120.00"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Deductible
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        $
                      </span>
                      <input
                        type="number"
                        value={formData.deductible}
                        onChange={(e) => setFormData(prev => ({ ...prev, deductible: e.target.value }))}
                        className="input-field pl-8"
                        placeholder="500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Effective Date
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, effectiveDate: e.target.value }))}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Renewal Date
                    </label>
                    <input
                      type="date"
                      value={formData.renewalDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, renewalDate: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Information
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={formData.contact.phone}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, phone: e.target.value }
                      }))}
                      className="input-field"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.contact.email}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value }
                      }))}
                      className="input-field"
                    />
                    <input
                      type="url"
                      placeholder="Website"
                      value={formData.contact.website}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, website: e.target.value }
                      }))}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="input-field"
                    rows={3}
                    placeholder="Additional notes about this policy..."
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingPolicy(null);
                      resetForm();
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={editingPolicy ? handleUpdatePolicy : handleAddPolicy}
                    className="btn-primary flex-1"
                  >
                    {editingPolicy ? 'Update Policy' : 'Add Policy'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Policies List */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Insurance Policies ({policyAnalytics.totalPolicies})
        </h2>

        {policies.length === 0 ? (
          <div className="text-center py-12">
            <Shield className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No insurance policies yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Start by adding your first insurance policy to track renewals and coverage.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              Add Your First Policy
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {policies.map((policy) => {
              const status = getPolicyStatus(policy);
              const TypeIcon = getTypeIcon(policy.type);
              const daysUntilRenewal = differenceInDays(new Date(policy.renewalDate), new Date());

              return (
                <div key={policy.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${status.bgColor}`}>
                        <TypeIcon className={`w-6 h-6 ${status.color}`} />
                      </div>

                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                            {policy.name}
                          </h3>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${status.bgColor}`}>
                            {status.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {policy.provider} • Policy #{policy.policyNumber}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditPolicy(policy)}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                        title="Edit policy"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePolicy(policy.id)}
                        className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                        title="Delete policy"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Coverage</p>
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        ${policy.coverage.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Premium</p>
                      <p className="font-semibold text-red-600 dark:text-red-400">
                        ${policy.premium.toFixed(2)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Deductible</p>
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        ${policy.deductible.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Renewal Date</p>
                      <p className={`font-semibold ${
                        daysUntilRenewal < 0 ? 'text-red-600 dark:text-red-400' :
                        daysUntilRenewal <= 30 ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-gray-900 dark:text-gray-100'
                      }`}>
                        {format(new Date(policy.renewalDate), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>

                  {policy.notes && (
                    <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>Notes:</strong> {policy.notes}
                      </p>
                    </div>
                  )}

                  {/* Contact Information */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                      Contact Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      {policy.contact.phone && (
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          <a
                            href={`tel:${policy.contact.phone}`}
                            className="text-primary-600 dark:text-primary-400 hover:underline"
                          >
                            {policy.contact.phone}
                          </a>
                        </div>
                      )}

                      {policy.contact.email && (
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          <a
                            href={`mailto:${policy.contact.email}`}
                            className="text-primary-600 dark:text-primary-400 hover:underline"
                          >
                            {policy.contact.email}
                          </a>
                        </div>
                      )}

                      {policy.contact.website && (
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          <a
                            href={policy.contact.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 hover:underline"
                          >
                            Visit Website
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Policy Summary by Type */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Coverage Summary
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(policyAnalytics.policiesByType).map(([type, count]) => {
            const TypeIcon = getTypeIcon(type);
            const typePolicies = policies.filter(p => p.type === type);
            const totalCoverage = typePolicies.reduce((sum, p) => sum + p.coverage, 0);
            const totalPremium = typePolicies.reduce((sum, p) => sum + p.premium, 0);

            return (
              <div key={type} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <TypeIcon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 capitalize">
                      {type}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {count} polic{count > 1 ? 'ies' : 'y'}
                    </p>
                  </div>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Coverage:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      ${(totalCoverage / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Premium:</span>
                    <span className="font-medium text-red-600 dark:text-red-400">
                      ${totalPremium.toFixed(0)}/mo
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InsuranceManagement;
