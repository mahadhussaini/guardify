import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  BarChart3,
  Target,
  Plus,
  Edit,
  Trash2,
  Filter,
  Download,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  Zap,
  Activity,
  Calendar,
  Settings,
  RefreshCw,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  Sparkles,
  Clock,
  Star,
  StarOff,
  Trending,
  Wallet,
  Building,
  Bitcoin,
  Coins,
  Home,
  Briefcase,
  Shield,
  Calculator,
  LineChart
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart as RechartsLineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  ScatterChart,
  Scatter,
  ReferenceLine,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { format, differenceInDays } from 'date-fns';

import { useAuth } from '../contexts/AuthContext';

const Investments = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('portfolio');

  const [showAddInvestment, setShowAddInvestment] = useState(false);

  const [isLoading, setIsLoading] = useState(false);


  // Investment types and categories
  const investmentTypes = [
    { id: 'stocks', label: 'Stocks', icon: TrendingUp, color: '#22c55e' },
    { id: 'bonds', label: 'Bonds', icon: Shield, color: '#0ea5e9' },
    { id: 'etfs', label: 'ETFs', icon: Layers, color: '#8b5cf6' },
    { id: 'mutual_funds', label: 'Mutual Funds', icon: Briefcase, color: '#f59e0b' },
    { id: 'crypto', label: 'Cryptocurrency', icon: Bitcoin, color: '#ef4444' },
    { id: 'real_estate', label: 'Real Estate', icon: Home, color: '#06b6d4' },
    { id: 'retirement', label: 'Retirement', icon: Award, color: '#ec4899' },
    { id: 'other', label: 'Other', icon: Wallet, color: '#84cc16' }
  ];

  // Sample investment data (in a real app, this would come from an API or database)
  const [investments, setInvestments] = useState([
    {
      id: '1',
      name: 'Apple Inc.',
      symbol: 'AAPL',
      type: 'stocks',
      quantity: 50,
      purchasePrice: 150.00,
      currentPrice: 175.25,
      purchaseDate: '2023-01-15',
      category: 'Technology',
      dividendYield: 0.82,
      sector: 'Technology'
    },
    {
      id: '2',
      name: 'S&P 500 ETF',
      symbol: 'SPY',
      type: 'etfs',
      quantity: 25,
      purchasePrice: 400.00,
      currentPrice: 445.80,
      purchaseDate: '2023-02-20',
      category: 'Index Funds',
      dividendYield: 1.45,
      sector: 'Diversified'
    },
    {
      id: '3',
      name: 'Bitcoin',
      symbol: 'BTC',
      type: 'crypto',
      quantity: 0.5,
      purchasePrice: 30000.00,
      currentPrice: 45000.00,
      purchaseDate: '2023-03-10',
      category: 'Cryptocurrency',
      dividendYield: 0,
      sector: 'Digital Assets'
    },
    {
      id: '4',
      name: 'US Treasury Bond',
      symbol: 'TLT',
      type: 'bonds',
      quantity: 100,
      purchasePrice: 120.00,
      currentPrice: 118.50,
      purchaseDate: '2023-04-05',
      category: 'Government Bonds',
      dividendYield: 3.2,
      sector: 'Fixed Income'
    },
    {
      id: '5',
      name: 'Growth Fund',
      symbol: 'RGAGX',
      type: 'mutual_funds',
      quantity: 200,
      purchasePrice: 50.00,
      currentPrice: 57.25,
      purchaseDate: '2023-05-12',
      category: 'Growth Funds',
      dividendYield: 1.1,
      sector: 'Equity'
    }
  ]);

  // Calculate portfolio analytics
  const portfolioAnalytics = useMemo(() => {
    if (!investments.length) {
      return {
        totalValue: 0,
        totalInvested: 0,
        totalReturn: 0,
        totalReturnPercent: 0,
        dailyChange: 0,
        dailyChangePercent: 0,
        dividendIncome: 0,
        annualizedReturn: 0,
        bestPerformer: null,
        worstPerformer: null,
        diversification: {},
        riskMetrics: {}
      };
    }

    const totalValue = investments.reduce((sum, inv) => sum + (inv.currentPrice * inv.quantity), 0);
    const totalInvested = investments.reduce((sum, inv) => sum + (inv.purchasePrice * inv.quantity), 0);
    const totalReturn = totalValue - totalInvested;
    const totalReturnPercent = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;

    // Calculate daily change (simulated)
    const dailyChange = totalReturn * 0.02; // 2% daily change for demo
    const dailyChangePercent = totalInvested > 0 ? (dailyChange / totalValue) * 100 : 0;

    // Calculate dividend income
    const dividendIncome = investments.reduce((sum, inv) =>
      sum + ((inv.currentPrice * inv.quantity * inv.dividendYield) / 100), 0);

    // Calculate annualized return
    const avgHoldingPeriod = investments.reduce((sum, inv) => {
      const days = differenceInDays(new Date(), new Date(inv.purchaseDate));
      return sum + days;
    }, 0) / investments.length;
    const annualizedReturn = avgHoldingPeriod > 0 ? (totalReturnPercent * 365) / avgHoldingPeriod : 0;

    // Find best and worst performers
    const performers = investments.map(inv => ({
      ...inv,
      return: ((inv.currentPrice - inv.purchasePrice) / inv.purchasePrice) * 100,
      currentValue: inv.currentPrice * inv.quantity
    }));

    const bestPerformer = performers.reduce((best, current) =>
      current.return > best.return ? current : best);
    const worstPerformer = performers.reduce((worst, current) =>
      current.return < worst.return ? current : worst);

    // Calculate diversification by type
    const diversification = investments.reduce((acc, inv) => {
      const value = inv.currentPrice * inv.quantity;
      acc[inv.type] = (acc[inv.type] || 0) + value;
      return acc;
    }, {});

    // Calculate risk metrics
    const returns = performers.map(p => p.return);
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);

    return {
      totalValue,
      totalInvested,
      totalReturn,
      totalReturnPercent,
      dailyChange,
      dailyChangePercent,
      dividendIncome,
      annualizedReturn,
      bestPerformer,
      worstPerformer,
      diversification,
      riskMetrics: {
        volatility: stdDev,
        sharpeRatio: avgReturn / stdDev, // Simplified calculation
        maxDrawdown: Math.abs(Math.min(...returns) - Math.max(...returns))
      }
    };
  }, [investments]);

  // Generate investment insights
  const investmentInsights = useMemo(() => {
    const insights = [];

    if (portfolioAnalytics.totalValue === 0) {
      insights.push({
        type: 'info',
        priority: 'high',
        title: 'Start Your Investment Journey',
        description: 'Begin building your portfolio with diversified investments.',
        action: 'Add your first investment to get started.'
      });
      return insights;
    }

    // Performance insights
    if (portfolioAnalytics.totalReturnPercent > 10) {
      insights.push({
        type: 'success',
        priority: 'high',
        title: 'Strong Portfolio Performance',
        description: `Your portfolio has gained ${portfolioAnalytics.totalReturnPercent.toFixed(1)}% since inception.`,
        action: 'Consider rebalancing or taking profits if appropriate.'
      });
    } else if (portfolioAnalytics.totalReturnPercent < -5) {
      insights.push({
        type: 'warning',
        priority: 'high',
        title: 'Portfolio Underperforming',
        description: `Your portfolio is down ${Math.abs(portfolioAnalytics.totalReturnPercent).toFixed(1)}%.`,
        action: 'Review your investment strategy and consider diversification.'
      });
    }

    // Diversification insights
    const diversificationScore = Object.keys(portfolioAnalytics.diversification).length;
    if (diversificationScore < 3) {
      insights.push({
        type: 'warning',
        priority: 'medium',
        title: 'Low Diversification',
        description: 'Your portfolio is concentrated in few asset types.',
        action: 'Consider adding different types of investments for better diversification.'
      });
    }

    // Dividend insights
    if (portfolioAnalytics.dividendIncome > 0) {
      insights.push({
        type: 'info',
        priority: 'medium',
        title: 'Dividend Income',
        description: `Your portfolio generates $${portfolioAnalytics.dividendIncome.toFixed(0)} in annual dividends.`,
        action: 'Consider reinvesting dividends for compound growth.'
      });
    }

    // Risk insights
    if (portfolioAnalytics.riskMetrics.volatility > 20) {
      insights.push({
        type: 'warning',
        priority: 'medium',
        title: 'High Portfolio Volatility',
        description: 'Your portfolio shows high volatility which may indicate higher risk.',
        action: 'Consider adding more stable investments to reduce volatility.'
      });
    }

    return insights.slice(0, 4);
  }, [portfolioAnalytics]);

  // Generate investment recommendations
  const investmentRecommendations = useMemo(() => {
    const recommendations = [];

    // Emergency fund recommendation
    recommendations.push({
      type: 'safety',
      priority: 'high',
      title: 'Emergency Fund',
      description: 'Ensure you have 3-6 months of expenses in liquid savings.',
      action: 'Build or maintain an emergency fund before aggressive investing.'
    });

    // Diversification recommendation
    const typeCount = Object.keys(portfolioAnalytics.diversification).length;
    if (typeCount < 4) {
      recommendations.push({
        type: 'diversification',
        priority: 'high',
        title: 'Improve Diversification',
        description: 'Consider adding bonds or international investments.',
        action: 'Add investments from different asset classes and regions.'
      });
    }

    // Age-based recommendations
    if (user?.age > 50) {
      recommendations.push({
        type: 'retirement',
        priority: 'high',
        title: 'Retirement Focus',
        description: 'Consider shifting towards more conservative investments.',
        action: 'Increase allocation to bonds and dividend-paying stocks.'
      });
    }

    // Dollar-cost averaging
    recommendations.push({
      type: 'strategy',
      priority: 'medium',
      title: 'Dollar-Cost Averaging',
      description: 'Consider regular, fixed-amount investments.',
      action: 'Set up automatic monthly investments to reduce timing risk.'
    });

    return recommendations.slice(0, 3);
  }, [portfolioAnalytics, user]);





  const deleteInvestment = (id) => {
    setInvestments(investments.filter(inv => inv.id !== id));
  };

  const exportPortfolio = () => {
    const exportData = {
      portfolio: investments,
      analytics: portfolioAnalytics,
      exportDate: new Date().toISOString(),
      user: user?.name
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desaign-portfolio-${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const refreshPrices = () => {
    setIsLoading(true);
    // Simulate API call to refresh prices
    setTimeout(() => {
      // Update prices with small random changes for demo
      setInvestments(investments.map(inv => ({
        ...inv,
        currentPrice: inv.currentPrice * (1 + (Math.random() - 0.5) * 0.02) // ±1% change
      })));
      setIsLoading(false);
    }, 2000);
  };

  const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Wallet className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Investment Portfolio
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your investments and monitor performance
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowAddInvestment(true)}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Investment</span>
          </button>

          <button
            onClick={exportPortfolio}
            className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Portfolio Value</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${portfolioAnalytics.totalValue.toLocaleString()}
              </p>
            </div>
            <Wallet className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span className={`font-medium ${portfolioAnalytics.dailyChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {portfolioAnalytics.dailyChange >= 0 ? '+' : ''}${portfolioAnalytics.dailyChange.toFixed(0)}
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-2">
              ({portfolioAnalytics.dailyChangePercent >= 0 ? '+' : ''}{portfolioAnalytics.dailyChangePercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Return</p>
              <p className={`text-2xl font-bold ${portfolioAnalytics.totalReturn >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                ${portfolioAnalytics.totalReturn.toLocaleString()}
              </p>
            </div>
            {portfolioAnalytics.totalReturn >= 0 ? (
              <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
            )}
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span className={`font-medium ${portfolioAnalytics.totalReturnPercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {portfolioAnalytics.totalReturnPercent >= 0 ? '+' : ''}{portfolioAnalytics.totalReturnPercent.toFixed(1)}%
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-2">total return</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Dividend Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${portfolioAnalytics.dividendIncome.toFixed(0)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Annual dividend yield
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Annualized Return</p>
              <p className={`text-2xl font-bold ${portfolioAnalytics.annualizedReturn >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {portfolioAnalytics.annualizedReturn.toFixed(1)}%
              </p>
            </div>
            <Activity className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Annual performance rate
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'portfolio', label: 'Portfolio', icon: Wallet },
            { id: 'performance', label: 'Performance', icon: TrendingUp },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'goals', label: 'Goals', icon: Target }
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

      {/* Tab Content */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          {/* Investment Holdings */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Your Investments
              </h2>
              <button
                onClick={refreshPrices}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh Prices</span>
              </button>
            </div>

            {investments.length === 0 ? (
              <div className="text-center py-12">
                <Wallet className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No Investments Yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Start building your investment portfolio.
                </p>
                <button
                  onClick={() => setShowAddInvestment(true)}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Add Your First Investment
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200 dark:border-gray-700">
                    <tr className="text-left">
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Asset</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Type</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Quantity</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Current Price</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Market Value</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Gain/Loss</th>
                      <th className="pb-3 font-semibold text-gray-900 dark:text-gray-100">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {investments.map((investment) => {
                      const currentValue = investment.currentPrice * investment.quantity;
                      const investedValue = investment.purchasePrice * investment.quantity;
                      const gainLoss = currentValue - investedValue;
                      const gainLossPercent = investedValue > 0 ? (gainLoss / investedValue) * 100 : 0;

                      const typeInfo = investmentTypes.find(t => t.id === investment.type);

                      return (
                        <tr key={investment.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="py-4">
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-gray-100">
                                {investment.name}
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                {investment.symbol}
                              </div>
                            </div>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center space-x-2">
                              {typeInfo && <typeInfo.icon className="w-4 h-4" style={{ color: typeInfo.color }} />}
                              <span className="text-sm">{typeInfo?.label || investment.type}</span>
                            </div>
                          </td>
                          <td className="py-4 text-sm text-gray-900 dark:text-gray-100">
                            {investment.quantity}
                          </td>
                          <td className="py-4 text-sm text-gray-900 dark:text-gray-100">
                            ${investment.currentPrice.toFixed(2)}
                          </td>
                          <td className="py-4 text-sm font-semibold text-gray-900 dark:text-gray-100">
                            ${currentValue.toFixed(2)}
                          </td>
                          <td className="py-4">
                            <div className={`text-sm font-semibold ${gainLoss >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                              ${gainLoss.toFixed(2)}
                            </div>
                            <div className={`text-xs ${gainLoss >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                              {gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(1)}%
                            </div>
                          </td>
                          <td className="py-4">
                            <div className="flex space-x-2">
                              <button
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {/* Edit logic */}}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteInvestment(investment.id)}
                                className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Portfolio Performance
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={investments.map(inv => ({
                    name: inv.name,
                    invested: inv.purchasePrice * inv.quantity,
                    current: inv.currentPrice * inv.quantity
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
                    <Area
                      type="monotone"
                      dataKey="current"
                      stackId="1"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.6}
                      name="Current Value"
                    />
                    <Area
                      type="monotone"
                      dataKey="invested"
                      stackId="2"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.6}
                      name="Invested Amount"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Performers */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Top Performers
              </h2>
              <div className="space-y-4">
                {portfolioAnalytics.bestPerformer && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-green-900 dark:text-green-100">
                        Best Performer
                      </h3>
                      <Star className="w-5 h-5 text-yellow-500" />
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-200 mb-1">
                      {portfolioAnalytics.bestPerformer.name}
                    </p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      +{((portfolioAnalytics.bestPerformer.currentPrice - portfolioAnalytics.bestPerformer.purchasePrice) / portfolioAnalytics.bestPerformer.purchasePrice * 100).toFixed(1)}%
                    </p>
                  </div>
                )}

                {portfolioAnalytics.worstPerformer && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-red-900 dark:text-red-100">
                        Underperformer
                      </h3>
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    </div>
                    <p className="text-sm text-red-800 dark:text-red-200 mb-1">
                      {portfolioAnalytics.worstPerformer.name}
                    </p>
                    <p className="text-lg font-bold text-red-600 dark:text-red-400">
                      {((portfolioAnalytics.worstPerformer.currentPrice - portfolioAnalytics.worstPerformer.purchasePrice) / portfolioAnalytics.worstPerformer.purchasePrice * 100).toFixed(1)}%
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Asset Allocation */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Asset Allocation
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={Object.entries(portfolioAnalytics.diversification).map(([type, value]) => ({
                        name: investmentTypes.find(t => t.id === type)?.label || type,
                        value
                      }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {Object.entries(portfolioAnalytics.diversification).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Value']} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Risk Metrics */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Risk Metrics
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Portfolio Volatility</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioAnalytics.riskMetrics.volatility.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Sharpe Ratio</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioAnalytics.riskMetrics.sharpeRatio.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Max Drawdown</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioAnalytics.riskMetrics.maxDrawdown.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Diversification Score</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {Object.keys(portfolioAnalytics.diversification).length}/8
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Goals Tab */}
      {activeTab === 'goals' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Investment Goals
            </h2>
            <div className="text-center py-12">
              <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Investment Goals Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Set financial goals and track your progress towards achieving them.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AI Insights */}
      {investmentInsights.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              AI Investment Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {investmentInsights.map((insight, index) => {
              const colorClasses = {
                success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
                warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
                info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${colorClasses[insight.type]}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{insight.title}</h3>
                      <p className="text-sm opacity-90 mb-2">{insight.description}</p>
                      <p className="text-xs font-medium opacity-75">💡 {insight.action}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Investment Recommendations */}
      {investmentRecommendations.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-4">
            <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Investment Recommendations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {investmentRecommendations.map((rec, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                    <Target className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {rec.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {rec.description}
                    </p>
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                      💡 {rec.action}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Investment Modal */}
      {showAddInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Add Investment
            </h2>
            {/* Add investment form would go here */}
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowAddInvestment(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Add investment logic
                  setShowAddInvestment(false);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                Add Investment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Investments;
