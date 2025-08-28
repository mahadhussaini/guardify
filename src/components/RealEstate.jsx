import React, { useState, useMemo } from 'react';
import {
  Home,
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  MapPin,
  Building,
  Car,
  Plus,
  Edit,
  Trash2,
  PieChart,
  BarChart3,
  Target,
  AlertTriangle
} from 'lucide-react';
import { format, differenceInMonths } from 'date-fns';

const RealEstate = () => {
  const [properties, setProperties] = useState([
    {
      id: '1',
      name: 'Primary Residence',
      type: 'primary',
      address: '123 Main St, Anytown, USA',
      purchasePrice: 450000,
      currentValue: 520000,
      purchaseDate: '2020-03-15',
      mortgageBalance: 320000,
      monthlyPayment: 2200,
      interestRate: 3.5,
      loanTerm: 30,
      propertyTaxes: 4800,
      insurance: 1200,
      hoaFees: 0,
      squareFootage: 2400,
      bedrooms: 4,
      bathrooms: 3,
      yearBuilt: 2018,
      notes: 'Beautiful family home with updated kitchen'
    },
    {
      id: '2',
      name: 'Investment Property',
      type: 'rental',
      address: '456 Oak Ave, Suburbia, USA',
      purchasePrice: 280000,
      currentValue: 310000,
      purchaseDate: '2021-08-20',
      mortgageBalance: 240000,
      monthlyPayment: 1400,
      interestRate: 3.25,
      loanTerm: 30,
      propertyTaxes: 2800,
      insurance: 900,
      hoaFees: 0,
      squareFootage: 1800,
      bedrooms: 3,
      bathrooms: 2,
      yearBuilt: 2015,
      monthlyRent: 2200,
      occupancyRate: 95,
      maintenanceCosts: 400,
      notes: 'Great rental property with steady income'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [mortgageCalculator, setMortgageCalculator] = useState({
    loanAmount: 400000,
    interestRate: 6.5,
    loanTerm: 30,
    downPayment: 80000,
    propertyTaxes: 4800,
    insurance: 1200,
    hoaFees: 0,
    extraPayment: 0
  });

  const [formData, setFormData] = useState({
    name: '',
    type: 'primary',
    address: '',
    purchasePrice: '',
    currentValue: '',
    purchaseDate: '',
    mortgageBalance: '',
    monthlyPayment: '',
    interestRate: '',
    loanTerm: 30,
    propertyTaxes: '',
    insurance: '',
    hoaFees: '',
    squareFootage: '',
    bedrooms: '',
    bathrooms: '',
    yearBuilt: '',
    monthlyRent: '',
    occupancyRate: 95,
    maintenanceCosts: '',
    notes: ''
  });

  // Calculate real estate analytics
  const analytics = useMemo(() => {
    const totalValue = properties.reduce((sum, prop) => sum + prop.currentValue, 0);
    const totalEquity = properties.reduce((sum, prop) => sum + (prop.currentValue - prop.mortgageBalance), 0);
    const totalMortgage = properties.reduce((sum, prop) => sum + prop.mortgageBalance, 0);
    const monthlyIncome = properties
      .filter(p => p.type === 'rental')
      .reduce((sum, prop) => sum + (prop.monthlyRent || 0), 0);
    const monthlyExpenses = properties.reduce((sum, prop) => {
      const monthlyExpenses = prop.monthlyPayment + (prop.propertyTaxes / 12) + (prop.insurance / 12) + (prop.hoaFees || 0);
      return sum + monthlyExpenses;
    }, 0);

    const netMonthlyIncome = monthlyIncome - monthlyExpenses;
    const totalAppreciation = properties.reduce((sum, prop) => sum + (prop.currentValue - prop.purchasePrice), 0);
    const avgAppreciationRate = properties.length > 0 ? (totalAppreciation / properties.reduce((sum, prop) => sum + prop.purchasePrice, 0)) * 100 : 0;

    return {
      totalValue,
      totalEquity,
      totalMortgage,
      monthlyIncome,
      monthlyExpenses,
      netMonthlyIncome,
      totalAppreciation,
      avgAppreciationRate,
      loanToValueRatio: totalMortgage > 0 ? (totalMortgage / totalValue) * 100 : 0
    };
  }, [properties]);

  // Calculate mortgage payments
  const mortgageCalculation = useMemo(() => {
    const { loanAmount, interestRate, loanTerm, downPayment, propertyTaxes, insurance, hoaFees, extraPayment } = mortgageCalculator;

    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    const totalPayment = monthlyPayment + (propertyTaxes / 12) + (insurance / 12) + (hoaFees || 0) + (extraPayment || 0);
    const totalInterest = (monthlyPayment * numberOfPayments) - principal;
    const totalCost = principal + totalInterest + (propertyTaxes * loanTerm) + (insurance * loanTerm) + ((hoaFees || 0) * 12 * loanTerm);

    return {
      principal,
      monthlyPayment: monthlyPayment || 0,
      totalMonthlyPayment: totalPayment || 0,
      totalInterest,
      totalCost,
      downPaymentPercent: (downPayment / loanAmount) * 100
    };
  }, [mortgageCalculator]);

  const handleAddProperty = () => {
    if (!formData.name || !formData.purchasePrice) {
      alert('Please fill in required fields');
      return;
    }

    const newProperty = {
      id: Date.now().toString(),
      ...formData,
      purchasePrice: parseFloat(formData.purchasePrice),
      currentValue: parseFloat(formData.currentValue) || parseFloat(formData.purchasePrice),
      mortgageBalance: parseFloat(formData.mortgageBalance) || 0,
      monthlyPayment: parseFloat(formData.monthlyPayment) || 0,
      interestRate: parseFloat(formData.interestRate) || 0,
      loanTerm: parseInt(formData.loanTerm) || 30,
      propertyTaxes: parseFloat(formData.propertyTaxes) || 0,
      insurance: parseFloat(formData.insurance) || 0,
      hoaFees: parseFloat(formData.hoaFees) || 0,
      squareFootage: parseInt(formData.squareFootage) || 0,
      bedrooms: parseInt(formData.bedrooms) || 0,
      bathrooms: parseInt(formData.bathrooms) || 0,
      yearBuilt: parseInt(formData.yearBuilt) || 0,
      monthlyRent: parseFloat(formData.monthlyRent) || 0,
      occupancyRate: parseFloat(formData.occupancyRate) || 100,
      maintenanceCosts: parseFloat(formData.maintenanceCosts) || 0
    };

    setProperties(prev => [...prev, newProperty]);
    resetForm();
    setShowAddForm(false);
  };

  const handleEditProperty = (property) => {
    setEditingProperty(property);
    setFormData({
      ...property,
      purchasePrice: property.purchasePrice.toString(),
      currentValue: property.currentValue.toString(),
      mortgageBalance: property.mortgageBalance.toString(),
      monthlyPayment: property.monthlyPayment.toString(),
      interestRate: property.interestRate.toString(),
      propertyTaxes: property.propertyTaxes.toString(),
      insurance: property.insurance.toString(),
      hoaFees: property.hoaFees.toString(),
      squareFootage: property.squareFootage.toString(),
      bedrooms: property.bedrooms.toString(),
      bathrooms: property.bathrooms.toString(),
      yearBuilt: property.yearBuilt.toString(),
      monthlyRent: property.monthlyRent?.toString() || '',
      maintenanceCosts: property.maintenanceCosts?.toString() || ''
    });
    setShowAddForm(true);
  };

  const handleUpdateProperty = () => {
    if (!editingProperty) return;

    setProperties(prev => prev.map(property =>
      property.id === editingProperty.id
        ? {
            ...property,
            ...formData,
            purchasePrice: parseFloat(formData.purchasePrice),
            currentValue: parseFloat(formData.currentValue) || parseFloat(formData.purchasePrice),
            mortgageBalance: parseFloat(formData.mortgageBalance) || 0,
            monthlyPayment: parseFloat(formData.monthlyPayment) || 0,
            interestRate: parseFloat(formData.interestRate) || 0,
            loanTerm: parseInt(formData.loanTerm) || 30,
            propertyTaxes: parseFloat(formData.propertyTaxes) || 0,
            insurance: parseFloat(formData.insurance) || 0,
            hoaFees: parseFloat(formData.hoaFees) || 0,
            squareFootage: parseInt(formData.squareFootage) || 0,
            bedrooms: parseInt(formData.bedrooms) || 0,
            bathrooms: parseInt(formData.bathrooms) || 0,
            yearBuilt: parseInt(formData.yearBuilt) || 0,
            monthlyRent: parseFloat(formData.monthlyRent) || 0,
            maintenanceCosts: parseFloat(formData.maintenanceCosts) || 0
          }
        : property
    ));

    setEditingProperty(null);
    resetForm();
    setShowAddForm(false);
  };

  const handleDeleteProperty = (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties(prev => prev.filter(property => property.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'primary',
      address: '',
      purchasePrice: '',
      currentValue: '',
      purchaseDate: '',
      mortgageBalance: '',
      monthlyPayment: '',
      interestRate: '',
      loanTerm: 30,
      propertyTaxes: '',
      insurance: '',
      hoaFees: '',
      squareFootage: '',
      bedrooms: '',
      bathrooms: '',
      yearBuilt: '',
      monthlyRent: '',
      occupancyRate: 95,
      maintenanceCosts: '',
      notes: ''
    });
  };

  const calculateEquity = (property) => {
    return property.currentValue - property.mortgageBalance;
  };

  const calculateAppreciation = (property) => {
    return ((property.currentValue - property.purchasePrice) / property.purchasePrice) * 100;
  };

  const calculateCashFlow = (property) => {
    if (property.type !== 'rental') return 0;
    const monthlyExpenses = property.monthlyPayment + (property.propertyTaxes / 12) + (property.insurance / 12) + (property.hoaFees || 0) + (property.maintenanceCosts || 0);
    return (property.monthlyRent || 0) - monthlyExpenses;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Home className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Real Estate Portfolio
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track properties, mortgages, and real estate investments
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Property
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${(analytics.totalValue / 1000000).toFixed(2)}M
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Equity</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${(analytics.totalEquity / 1000).toFixed(0)}K
              </p>
            </div>
            <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${analytics.monthlyExpenses.toFixed(0)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Appreciation</p>
              <p className={`text-2xl font-bold ${
                analytics.avgAppreciationRate >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {analytics.avgAppreciationRate.toFixed(1)}%
              </p>
            </div>
            {analytics.avgAppreciationRate >= 0 ? (
              <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
            )}
          </div>
        </div>
      </div>

      {/* Mortgage Calculator */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Calculator className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          Mortgage Calculator
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Loan Amount
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.loanAmount}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, loanAmount: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="400000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Down Payment
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.downPayment}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, downPayment: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="80000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={mortgageCalculator.interestRate}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, interestRate: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="6.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Loan Term (years)
                </label>
                <select
                  value={mortgageCalculator.loanTerm}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, loanTerm: parseInt(e.target.value) }))}
                  className="input-field"
                >
                  <option value="15">15 years</option>
                  <option value="20">20 years</option>
                  <option value="30">30 years</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Property Taxes
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.propertyTaxes}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, propertyTaxes: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="4800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Insurance
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.insurance}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, insurance: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="1200"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  HOA Fees
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.hoaFees}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, hoaFees: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Extra Payment
                </label>
                <input
                  type="number"
                  value={mortgageCalculator.extraPayment}
                  onChange={(e) => setMortgageCalculator(prev => ({ ...prev, extraPayment: parseFloat(e.target.value) || 0 }))}
                  className="input-field"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Monthly Payment Breakdown</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Principal & Interest</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    ${mortgageCalculation.monthlyPayment.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Property Taxes</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    ${(mortgageCalculator.propertyTaxes / 12).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Insurance</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    ${(mortgageCalculator.insurance / 12).toFixed(2)}
                  </span>
                </div>
                {mortgageCalculator.hoaFees > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">HOA Fees</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      ${mortgageCalculator.hoaFees.toFixed(2)}
                    </span>
                  </div>
                )}
                {mortgageCalculator.extraPayment > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Extra Payment</span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      +${mortgageCalculator.extraPayment.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="border-t border-gray-300 dark:border-gray-600 pt-2 flex justify-between">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">Total Monthly</span>
                  <span className="font-semibold text-primary-600 dark:text-primary-400">
                    ${mortgageCalculation.totalMonthlyPayment.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Loan Summary</h3>
              <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                <div className="flex justify-between">
                  <span>Down Payment</span>
                  <span>${mortgageCalculator.downPayment.toFixed(2)} ({mortgageCalculation.downPaymentPercent.toFixed(1)}%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Interest</span>
                  <span>${mortgageCalculation.totalInterest.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Cost</span>
                  <span>${mortgageCalculation.totalCost.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Property Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {editingProperty ? 'Edit Property' : 'Add New Property'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingProperty(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Property Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="input-field"
                      placeholder="e.g., Primary Residence"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Property Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="input-field"
                    >
                      <option value="primary">Primary Residence</option>
                      <option value="rental">Rental Property</option>
                      <option value="vacation">Vacation Home</option>
                      <option value="investment">Investment Property</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="input-field"
                    placeholder="123 Main St, City, State, ZIP"
                  />
                </div>

                {/* Financial Information */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Purchase Price *
                    </label>
                    <input
                      type="number"
                      value={formData.purchasePrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, purchasePrice: e.target.value }))}
                      className="input-field"
                      placeholder="450000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Current Value
                    </label>
                    <input
                      type="number"
                      value={formData.currentValue}
                      onChange={(e) => setFormData(prev => ({ ...prev, currentValue: e.target.value }))}
                      className="input-field"
                      placeholder="520000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Purchase Date
                    </label>
                    <input
                      type="date"
                      value={formData.purchaseDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, purchaseDate: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Mortgage Information */}
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Mortgage Balance
                    </label>
                    <input
                      type="number"
                      value={formData.mortgageBalance}
                      onChange={(e) => setFormData(prev => ({ ...prev, mortgageBalance: e.target.value }))}
                      className="input-field"
                      placeholder="320000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Monthly Payment
                    </label>
                    <input
                      type="number"
                      value={formData.monthlyPayment}
                      onChange={(e) => setFormData(prev => ({ ...prev, monthlyPayment: e.target.value }))}
                      className="input-field"
                      placeholder="2200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.interestRate}
                      onChange={(e) => setFormData(prev => ({ ...prev, interestRate: e.target.value }))}
                      className="input-field"
                      placeholder="3.5"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Loan Term (years)
                    </label>
                    <select
                      value={formData.loanTerm}
                      onChange={(e) => setFormData(prev => ({ ...prev, loanTerm: e.target.value }))}
                      className="input-field"
                    >
                      <option value="15">15</option>
                      <option value="20">20</option>
                      <option value="30">30</option>
                    </select>
                  </div>
                </div>

                {/* Additional Costs */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Property Taxes
                    </label>
                    <input
                      type="number"
                      value={formData.propertyTaxes}
                      onChange={(e) => setFormData(prev => ({ ...prev, propertyTaxes: e.target.value }))}
                      className="input-field"
                      placeholder="4800"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Insurance
                    </label>
                    <input
                      type="number"
                      value={formData.insurance}
                      onChange={(e) => setFormData(prev => ({ ...prev, insurance: e.target.value }))}
                      className="input-field"
                      placeholder="1200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      HOA Fees
                    </label>
                    <input
                      type="number"
                      value={formData.hoaFees}
                      onChange={(e) => setFormData(prev => ({ ...prev, hoaFees: e.target.value }))}
                      className="input-field"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Property Details */}
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Square Footage
                    </label>
                    <input
                      type="number"
                      value={formData.squareFootage}
                      onChange={(e) => setFormData(prev => ({ ...prev, squareFootage: e.target.value }))}
                      className="input-field"
                      placeholder="2400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bedrooms
                    </label>
                    <input
                      type="number"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData(prev => ({ ...prev, bedrooms: e.target.value }))}
                      className="input-field"
                      placeholder="4"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bathrooms
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData(prev => ({ ...prev, bathrooms: e.target.value }))}
                      className="input-field"
                      placeholder="3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Year Built
                    </label>
                    <input
                      type="number"
                      value={formData.yearBuilt}
                      onChange={(e) => setFormData(prev => ({ ...prev, yearBuilt: e.target.value }))}
                      className="input-field"
                      placeholder="2018"
                    />
                  </div>
                </div>

                {/* Rental Information (if applicable) */}
                {formData.type === 'rental' && (
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Monthly Rent
                      </label>
                      <input
                        type="number"
                        value={formData.monthlyRent}
                        onChange={(e) => setFormData(prev => ({ ...prev, monthlyRent: e.target.value }))}
                        className="input-field"
                        placeholder="2200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Occupancy Rate (%)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={formData.occupancyRate}
                        onChange={(e) => setFormData(prev => ({ ...prev, occupancyRate: e.target.value }))}
                        className="input-field"
                        placeholder="95"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Maintenance Costs
                      </label>
                      <input
                        type="number"
                        value={formData.maintenanceCosts}
                        onChange={(e) => setFormData(prev => ({ ...prev, maintenanceCosts: e.target.value }))}
                        className="input-field"
                        placeholder="400"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="input-field"
                    rows={3}
                    placeholder="Additional notes about this property..."
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProperty(null);
                      resetForm();
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={editingProperty ? handleUpdateProperty : handleAddProperty}
                    className="btn-primary flex-1"
                  >
                    {editingProperty ? 'Update Property' : 'Add Property'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Properties List */}
      <div className="space-y-6">
        {properties.map((property) => {
          const equity = calculateEquity(property);
          const appreciation = calculateAppreciation(property);
          const cashFlow = calculateCashFlow(property);
          const monthsOwned = differenceInMonths(new Date(), new Date(property.purchaseDate));

          return (
            <div key={property.id} className="card">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                    <Building className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      {property.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {property.address || 'Address not provided'}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {property.type.charAt(0).toUpperCase() + property.type.slice(1)} •
                      Purchased {format(new Date(property.purchaseDate), 'MMM dd, yyyy')} •
                      Owned for {monthsOwned} months
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditProperty(property)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    title="Edit property"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProperty(property.id)}
                    className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    title="Delete property"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Current Value</p>
                  <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                    ${property.currentValue.toLocaleString()}
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Equity</p>
                  <p className={`text-lg font-semibold ${
                    equity > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    ${equity.toLocaleString()}
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Appreciation</p>
                  <p className={`text-lg font-semibold ${
                    appreciation >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {appreciation >= 0 ? '+' : ''}{appreciation.toFixed(1)}%
                  </p>
                </div>

                {property.type === 'rental' && (
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cash Flow</p>
                    <p className={`text-lg font-semibold ${
                      cashFlow >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      ${cashFlow.toFixed(0)}
                    </p>
                  </div>
                )}
              </div>

              {/* Property Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 dark:text-gray-400">Purchase Price</p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    ${property.purchasePrice.toLocaleString()}
                  </p>
                </div>

                {property.mortgageBalance > 0 && (
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Mortgage Balance</p>
                    <p className="font-semibold text-red-600 dark:text-red-400">
                      ${property.mortgageBalance.toLocaleString()}
                    </p>
                  </div>
                )}

                {property.monthlyPayment > 0 && (
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Monthly Payment</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      ${property.monthlyPayment.toLocaleString()}
                    </p>
                  </div>
                )}

                {property.type === 'rental' && property.monthlyRent > 0 && (
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Monthly Rent</p>
                    <p className="font-semibold text-green-600 dark:text-green-400">
                      ${property.monthlyRent.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              {property.notes && (
                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Notes:</strong> {property.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {properties.length === 0 && (
        <div className="card">
          <div className="text-center py-12">
            <Home className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No properties yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start building your real estate portfolio by adding your first property.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              Add Your First Property
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealEstate;
