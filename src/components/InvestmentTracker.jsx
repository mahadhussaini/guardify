import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Plus,
  Edit,
  Trash2,
  PieChart,
  BarChart3,
  DollarSign,
  Target,
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Settings
} from 'lucide-react';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area
} from 'recharts';
import { format, subDays } from 'date-fns';

const InvestmentTracker = () => {
  const [investments, setInvestments] = useState([
    {
      id: '1',
      name: 'Apple Inc.',
      symbol: 'AAPL',
      type: 'stock',
      shares: 50,
      avgPrice: 150.00,
      currentPrice: 175.50,
      totalInvested: 7500.00,
      currentValue: 8775.00,
      gain: 1275.00,
      gainPercent: 17.00,
      sector: 'Technology',
      purchaseDate: '2024-01-15',
      lastUpdated: new Date().toISOString()
    },
    {
      id: '2',
      name: 'S&P 500 ETF',
      symbol: 'SPY',
      type: 'etf',
      shares: 25,
      avgPrice: 400.00,
      currentPrice: 420.00,
      totalInvested: 10000.00,
      currentValue: 10500.00,
      gain: 500.00,
      gainPercent: 5.00,
      sector: 'Index Funds',
      purchaseDate: '2024-02-01',
      lastUpdated: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Emergency Fund',
      symbol: 'CASH',
      type: 'cash',
      shares: 1,
      avgPrice: 5000.00,
      currentPrice: 5000.00,
      totalInvested: 5000.00,
      currentValue: 5000.00,
      gain: 0,
      gainPercent: 0,
      sector: 'Cash',
      purchaseDate: '2024-01-01',
      lastUpdated: new Date().toISOString()
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingInvestment, setEditingInvestment] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    type: 'stock',
    shares: '',
    avgPrice: '',
    sector: ''
  });

  // Portfolio analytics
  const portfolioAnalytics = useMemo(() => {
    const totalInvested = investments.reduce((sum, inv) => sum + inv.totalInvested, 0);
    const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
    const totalGain = investments.reduce((sum, inv) => sum + inv.gain, 0);
    const totalGainPercent = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

    // Sector allocation
    const sectorAllocation = investments.reduce((acc, inv) => {
      acc[inv.sector] = (acc[inv.sector] || 0) + inv.currentValue;
      return acc;
    }, {});

    return {
      totalInvested,
      totalValue,
      totalGain,
      totalGainPercent,
      sectorAllocation: Object.entries(sectorAllocation).map(([sector, value]) => ({
        sector,
        value,
        percentage: (value / totalValue) * 100
      })),
      bestPerformer: investments.reduce((best, inv) =>
        inv.gainPercent > best.gainPercent ? inv : best, investments[0]
      ),
      worstPerformer: investments.reduce((worst, inv) =>
        inv.gainPercent < worst.gainPercent ? inv : worst, investments[0]
      )
    };
  }, [investments]);

  // Mock historical data for charts
  const historicalData = useMemo(() => {
    const data = [];
    for (let i = 29; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const baseValue = 22500 + Math.sin(i / 5) * 1000 + Math.random() * 500;
      data.push({
        date: format(date, 'MMM dd'),
        portfolio: Math.max(0, baseValue),
        benchmark: Math.max(0, baseValue * 0.95 + Math.sin(i / 3) * 300)
      });
    }
    return data;
  }, []);

  const handleAddInvestment = () => {
    const shares = parseFloat(formData.shares);
    const avgPrice = parseFloat(formData.avgPrice);

    if (!formData.name || !formData.symbol || !shares || !avgPrice) {
      alert('Please fill in all required fields');
      return;
    }

    const totalInvested = shares * avgPrice;
    const currentPrice = avgPrice * (0.9 + Math.random() * 0.2); // Mock current price
    const currentValue = shares * currentPrice;
    const gain = currentValue - totalInvested;
    const gainPercent = (gain / totalInvested) * 100;

    const newInvestment = {
      id: Date.now().toString(),
      name: formData.name,
      symbol: formData.symbol,
      type: formData.type,
      shares,
      avgPrice,
      currentPrice,
      totalInvested,
      currentValue,
      gain,
      gainPercent,
      sector: formData.sector || 'Other',
      purchaseDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString()
    };

    setInvestments(prev => [...prev, newInvestment]);
    setFormData({
      name: '',
      symbol: '',
      type: 'stock',
      shares: '',
      avgPrice: '',
      sector: ''
    });
    setShowAddForm(false);
  };

  const handleEditInvestment = (investment) => {
    setEditingInvestment(investment);
    setFormData({
      name: investment.name,
      symbol: investment.symbol,
      type: investment.type,
      shares: investment.shares.toString(),
      avgPrice: investment.avgPrice.toString(),
      sector: investment.sector
    });
    setShowAddForm(true);
  };

  const handleUpdateInvestment = () => {
    if (!editingInvestment) return;

    const shares = parseFloat(formData.shares);
    const avgPrice = parseFloat(formData.avgPrice);

    const totalInvested = shares * avgPrice;
    const currentValue = editingInvestment.currentValue; // Keep current value
    const gain = currentValue - totalInvested;
    const gainPercent = (gain / totalInvested) * 100;

    setInvestments(prev => prev.map(inv =>
      inv.id === editingInvestment.id
        ? {
            ...inv,
            name: formData.name,
            symbol: formData.symbol,
            type: formData.type,
            shares,
            avgPrice,
            totalInvested,
            gain,
            gainPercent,
            sector: formData.sector || 'Other'
          }
        : inv
    ));

    setEditingInvestment(null);
    setFormData({
      name: '',
      symbol: '',
      type: 'stock',
      shares: '',
      avgPrice: '',
      sector: ''
    });
    setShowAddForm(false);
  };

  const handleDeleteInvestment = (id) => {
    if (window.confirm('Are you sure you want to delete this investment?')) {
      setInvestments(prev => prev.filter(inv => inv.id !== id));
    }
  };

  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400 mr-2 sm:mr-3" />
            Investment Tracker
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Track your portfolio performance and investment goals
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center justify-center space-x-2 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Add Investment</span>
        </button>
      </div>

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Invested</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${portfolioAnalytics.totalInvested.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Value</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ${portfolioAnalytics.totalValue.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Gain/Loss</p>
              <p className={`text-2xl font-bold ${
                portfolioAnalytics.totalGain >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                ${portfolioAnalytics.totalGain.toLocaleString()}
              </p>
            </div>
            {portfolioAnalytics.totalGain >= 0 ? (
              <ArrowUpRight className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <ArrowDownRight className="w-8 h-8 text-red-600 dark:text-red-400" />
            )}
          </div>
          <div className={`mt-2 text-sm font-medium ${
            portfolioAnalytics.totalGainPercent >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}>
            {portfolioAnalytics.totalGainPercent >= 0 ? '+' : ''}{portfolioAnalytics.totalGainPercent.toFixed(2)}%
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Diversification</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Object.keys(portfolioAnalytics.sectorAllocation).length}
              </p>
            </div>
            <PieChart className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Sectors
          </div>
        </div>
      </div>

      {/* Add/Edit Investment Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {editingInvestment ? 'Edit Investment' : 'Add Investment'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingInvestment(null);
                    setFormData({
                      name: '',
                      symbol: '',
                      type: 'stock',
                      shares: '',
                      avgPrice: '',
                      sector: ''
                    });
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Investment Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., Apple Inc."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Symbol/Ticker
                  </label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) => setFormData(prev => ({ ...prev, symbol: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., AAPL"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="input-field"
                    >
                      <option value="stock">Stock</option>
                      <option value="etf">ETF</option>
                      <option value="mutual_fund">Mutual Fund</option>
                      <option value="bond">Bond</option>
                      <option value="cash">Cash</option>
                      <option value="crypto">Cryptocurrency</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sector
                    </label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData(prev => ({ ...prev, sector: e.target.value }))}
                      className="input-field"
                    >
                      <option value="">Select Sector</option>
                      <option value="Technology">Technology</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Financial">Financial</option>
                      <option value="Consumer">Consumer Goods</option>
                      <option value="Energy">Energy</option>
                      <option value="Index Funds">Index Funds</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Cash">Cash</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Shares/Units
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.shares}
                      onChange={(e) => setFormData(prev => ({ ...prev, shares: e.target.value }))}
                      className="input-field"
                      placeholder="100"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Avg Purchase Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.avgPrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, avgPrice: e.target.value }))}
                      className="input-field"
                      placeholder="150.00"
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingInvestment(null);
                      setFormData({
                        name: '',
                        symbol: '',
                        type: 'stock',
                        shares: '',
                        avgPrice: '',
                        sector: ''
                      });
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={editingInvestment ? handleUpdateInvestment : handleAddInvestment}
                    className="btn-primary flex-1"
                  >
                    {editingInvestment ? 'Update Investment' : 'Add Investment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Allocation */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Portfolio Allocation
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {portfolioAnalytics.sectorAllocation && portfolioAnalytics.sectorAllocation.length > 0 ? (
                <RechartsPieChart>
                  <Pie
                    data={portfolioAnalytics.sectorAllocation.filter(d => d && d.sector && typeof d.value === 'number' && typeof d.percentage === 'number')}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ sector, percentage }) => sector && percentage != null ? `${sector}: ${Number(percentage).toFixed(1)}%` : ''}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {portfolioAnalytics.sectorAllocation.filter(d => d && d.sector && typeof d.value === 'number').map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => {
                    if (value == null || value === undefined) return ['N/A', name || 'Value'];
                    return [`$${Number(value).toLocaleString()}`, name || 'Value'];
                  }} />
                </RechartsPieChart>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <PieChart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      No sector data available
                    </p>
                  </div>
                </div>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Portfolio Performance (30 Days)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {historicalData && historicalData.length > 0 ? (
                <AreaChart data={historicalData.filter(d => d && d.date && typeof d.portfolio === 'number' && typeof d.benchmark === 'number')}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => {
                    if (value == null || value === undefined) return ['N/A', name || ''];
                    return [`$${Number(value).toLocaleString()}`, name || ''];
                  }} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="portfolio"
                    stroke="#0ea5e9"
                    fill="#0ea5e9"
                    fillOpacity={0.3}
                    name="Your Portfolio"
                  />
                  <Area
                    type="monotone"
                    dataKey="benchmark"
                    stroke="#22c55e"
                    fill="#22c55e"
                    fillOpacity={0.3}
                    name="Benchmark"
                  />
                </AreaChart>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <TrendingUp className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      No performance data available
                    </p>
                  </div>
                </div>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Investments List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Your Investments ({investments.length})
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Sort by:
            </span>
            <select className="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700">
              <option>Value</option>
              <option>Gain %</option>
              <option>Name</option>
            </select>
          </div>
        </div>

        {investments.length === 0 ? (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No investments yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Start building your investment portfolio by adding your first investment.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              Add Your First Investment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {investments.map((investment) => (
              <div
                key={investment.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    investment.gainPercent >= 0
                      ? 'bg-green-100 dark:bg-green-900/20'
                      : 'bg-red-100 dark:bg-red-900/20'
                  }`}>
                    {investment.gainPercent >= 0 ? (
                      <TrendingUp className={`w-6 h-6 ${
                        investment.gainPercent >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`} />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {investment.name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>{investment.symbol}</span>
                      <span>•</span>
                      <span>{investment.shares} shares</span>
                      <span>•</span>
                      <span>{investment.sector}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      ${investment.currentValue.toLocaleString()}
                    </p>
                    <p className={`text-sm font-medium ${
                      investment.gainPercent >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {investment.gainPercent >= 0 ? '+' : ''}{investment.gainPercent.toFixed(2)}%
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEditInvestment(investment)}
                      className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      title="Edit investment"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteInvestment(investment.id)}
                      className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      title="Delete investment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestmentTracker;