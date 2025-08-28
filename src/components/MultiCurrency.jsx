import React, { useState, useMemo } from 'react';
import {
  DollarSign,
  Globe,
  TrendingUp,
  RefreshCw,
  Settings,
  Calculator,
  ArrowRightLeft,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Mock exchange rates (in a real app, this would come from an API)
const EXCHANGE_RATES = {
  USD: { USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110.0, CAD: 1.25, AUD: 1.35, CHF: 0.92, CNY: 6.45 },
  EUR: { EUR: 1, USD: 1.18, GBP: 0.86, JPY: 129.5, CAD: 1.47, AUD: 1.59, CHF: 1.08, CNY: 7.59 },
  GBP: { GBP: 1, USD: 1.37, EUR: 1.16, JPY: 150.5, CAD: 1.71, AUD: 1.85, CHF: 1.26, CNY: 8.83 },
  JPY: { JPY: 1, USD: 0.0091, EUR: 0.0077, GBP: 0.0066, CAD: 0.0114, AUD: 0.0123, CHF: 0.0084, CNY: 0.0587 },
  CAD: { CAD: 1, USD: 0.80, EUR: 0.68, GBP: 0.58, JPY: 87.8, AUD: 1.08, CHF: 0.74, CNY: 5.16 },
  AUD: { AUD: 1, USD: 0.74, EUR: 0.63, GBP: 0.54, JPY: 81.3, CAD: 0.93, CHF: 0.68, CNY: 4.78 },
  CHF: { CHF: 1, USD: 1.09, EUR: 0.93, GBP: 0.79, JPY: 119.6, CAD: 1.36, AUD: 1.47, CNY: 7.02 },
  CNY: { CNY: 1, USD: 0.155, EUR: 0.132, GBP: 0.113, JPY: 17.05, CAD: 0.194, AUD: 0.209, CHF: 0.142 }
};

const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CAD: 'C$',
  AUD: 'A$',
  CHF: 'CHF',
  CNY: '¥'
};

const CURRENCY_NAMES = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan'
};

const MultiCurrency = () => {
  const { user, updateUser } = useAuth();

  const [baseCurrency, setBaseCurrency] = useState(user?.preferences?.currency || 'USD');
  const [exchangeRates, setExchangeRates] = useState(EXCHANGE_RATES);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [showCurrencyConverter, setShowCurrencyConverter] = useState(false);
  const [converterFrom, setConverterFrom] = useState('USD');
  const [converterTo, setConverterTo] = useState('EUR');
  const [converterAmount, setConverterAmount] = useState(100);

  // Multi-currency settings


  // Mock transactions in different currencies
  const [multiCurrencyTransactions, setMultiCurrencyTransactions] = useState([
    {
      id: '1',
      amount: 2500,
      currency: 'USD',
      description: 'Monthly Salary',
      category: 'Income',
      date: new Date().toISOString().split('T')[0],
      type: 'income'
    },
    {
      id: '2',
      amount: 120,
      currency: 'EUR',
      description: 'Electricity Bill',
      category: 'Utilities',
      date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      type: 'expense'
    },
    {
      id: '3',
      amount: 85,
      currency: 'GBP',
      description: 'Grocery Shopping',
      category: 'Food',
      date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
      type: 'expense'
    },
    {
      id: '4',
      amount: 15000,
      currency: 'JPY',
      description: 'Freelance Payment',
      category: 'Income',
      date: new Date(Date.now() - 259200000).toISOString().split('T')[0],
      type: 'income'
    }
  ]);

  // Convert amount to base currency
  const convertToBaseCurrency = (amount, fromCurrency) => {
    if (fromCurrency === baseCurrency) return amount;
    const rate = exchangeRates[fromCurrency]?.[baseCurrency] || 1;
    return amount * rate;
  };



  // Calculate totals in base currency
  const totals = useMemo(() => {
    const convertedTransactions = multiCurrencyTransactions.map(t => ({
      ...t,
      amountInBase: convertToBaseCurrency(t.amount, t.currency)
    }));

    const totalIncome = convertedTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amountInBase, 0);

    const totalExpenses = convertedTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amountInBase, 0);

    const netIncome = totalIncome - totalExpenses;

    // Group by currency
    const byCurrency = convertedTransactions.reduce((acc, t) => {
      if (!acc[t.currency]) {
        acc[t.currency] = { income: 0, expenses: 0 };
      }
      if (t.type === 'income') {
        acc[t.currency].income += t.amount;
      } else {
        acc[t.currency].expenses += t.amount;
      }
      return acc;
    }, {});

    return {
      totalIncome,
      totalExpenses,
      netIncome,
      byCurrency,
      convertedTransactions
    };
  }, [multiCurrencyTransactions, baseCurrency, exchangeRates]);

  // Currency converter calculation
  const conversionResult = useMemo(() => {
    if (converterFrom === converterTo) return converterAmount;
    const rate = exchangeRates[converterFrom]?.[converterTo] || 1;
    return converterAmount * rate;
  }, [converterFrom, converterTo, converterAmount, exchangeRates]);

  // Update user's base currency preference
  const updateBaseCurrency = (newCurrency) => {
    setBaseCurrency(newCurrency);
    updateUser({
      ...user,
      preferences: {
        ...user.preferences,
        currency: newCurrency
      }
    });
  };

  // Refresh exchange rates (mock)
  const refreshExchangeRates = () => {
    // In a real app, this would fetch from an API
    setLastUpdated(new Date());
    // Simulate slight rate changes
    const updatedRates = { ...EXCHANGE_RATES };
    Object.keys(updatedRates).forEach(from => {
      Object.keys(updatedRates[from]).forEach(to => {
        if (from !== to) {
          const variation = (Math.random() - 0.5) * 0.02; // ±1% variation
          updatedRates[from][to] *= (1 + variation);
        }
      });
    });
    setExchangeRates(updatedRates);
  };

  // Add new transaction in different currency
  const addMultiCurrencyTransaction = () => {
    const newTransaction = {
      id: Date.now().toString(),
      amount: 100,
      currency: 'EUR',
      description: 'New Transaction',
      category: 'Other',
      date: new Date().toISOString().split('T')[0],
      type: 'expense'
    };
    setMultiCurrencyTransactions(prev => [...prev, newTransaction]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Globe className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Multi-Currency
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage finances across multiple currencies with real-time conversion
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowCurrencyConverter(true)}
            className="btn-secondary"
          >
            <Calculator className="w-4 h-4 mr-2" />
            Converter
          </button>
          <button
            onClick={refreshExchangeRates}
            className="btn-secondary"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Rates
          </button>
        </div>
      </div>

      {/* Base Currency Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Base Currency Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Primary Currency
            </label>
            <select
              value={baseCurrency}
              onChange={(e) => updateBaseCurrency(e.target.value)}
              className="input-field"
            >
              {Object.entries(CURRENCY_NAMES).map(([code, name]) => (
                <option key={code} value={code}>
                  {CURRENCY_SYMBOLS[code]} {name} ({code})
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              All amounts will be converted to this currency for totals and reports
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Exchange Rates Status
            </label>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Rates are updated automatically (demo mode)
            </p>
          </div>
        </div>
      </div>

      {/* Multi-Currency Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {CURRENCY_SYMBOLS[baseCurrency]}{totals.totalIncome.toFixed(2)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Across {Object.keys(totals.byCurrency).length} currencies
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {CURRENCY_SYMBOLS[baseCurrency]}{totals.totalExpenses.toFixed(2)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Converted to {baseCurrency}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Income</p>
              <p className={`text-2xl font-bold ${
                totals.netIncome >= 0 ? 'text-primary-600 dark:text-primary-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {CURRENCY_SYMBOLS[baseCurrency]}{totals.netIncome.toFixed(2)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {totals.netIncome >= 0 ? 'Positive' : 'Negative'} balance
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Currencies</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Object.keys(totals.byCurrency).length}
              </p>
            </div>
            <Globe className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Different currencies used
          </div>
        </div>
      </div>

      {/* Currency Converter Modal */}
      {showCurrencyConverter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Currency Converter
                </h2>
                <button
                  onClick={() => setShowCurrencyConverter(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={converterAmount}
                    onChange={(e) => setConverterAmount(parseFloat(e.target.value) || 0)}
                    className="input-field"
                    placeholder="100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      From
                    </label>
                    <select
                      value={converterFrom}
                      onChange={(e) => setConverterFrom(e.target.value)}
                      className="input-field"
                    >
                      {Object.entries(CURRENCY_NAMES).map(([code, name]) => (
                        <option key={code} value={code}>
                          {CURRENCY_SYMBOLS[code]} {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      To
                    </label>
                    <select
                      value={converterTo}
                      onChange={(e) => setConverterTo(e.target.value)}
                      className="input-field"
                    >
                      {Object.entries(CURRENCY_NAMES).map(([code, name]) => (
                        <option key={code} value={code}>
                          {CURRENCY_SYMBOLS[code]} {name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-center py-4">
                  <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {CURRENCY_SYMBOLS[converterFrom]}{converterAmount.toFixed(2)} {converterFrom}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">=</span>
                    <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {CURRENCY_SYMBOLS[converterTo]}{conversionResult.toFixed(2)} {converterTo}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Exchange rate: 1 {converterFrom} = {(exchangeRates[converterFrom]?.[converterTo] || 1).toFixed(4)} {converterTo}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transactions by Currency */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Transactions by Currency
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Description</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Category</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Converted</th>
              </tr>
            </thead>
            <tbody>
              {totals.convertedTransactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-gray-100">
                    {new Date(transaction.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-gray-100">
                    {transaction.description}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                    {transaction.category}
                  </td>
                  <td className={`py-3 px-4 text-sm font-medium ${
                    transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{CURRENCY_SYMBOLS[transaction.currency]}{transaction.amount.toFixed(2)} {transaction.currency}
                  </td>
                  <td className={`py-3 px-4 text-sm font-medium ${
                    transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{CURRENCY_SYMBOLS[baseCurrency]}{transaction.amountInBase.toFixed(2)} {baseCurrency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-center">
          <button
            onClick={addMultiCurrencyTransaction}
            className="btn-primary"
          >
            Add Multi-Currency Transaction
          </button>
        </div>
      </div>

      {/* Currency Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Income by Currency
          </h3>
          <div className="space-y-3">
            {Object.entries(totals.byCurrency).map(([currency, data]) => (
              <div key={currency} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{CURRENCY_SYMBOLS[currency]}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{currency}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {CURRENCY_NAMES[currency]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                    {CURRENCY_SYMBOLS[currency]}{data.income.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    = {CURRENCY_SYMBOLS[baseCurrency]}{convertToBaseCurrency(data.income, currency).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Expenses by Currency
          </h3>
          <div className="space-y-3">
            {Object.entries(totals.byCurrency).map(([currency, data]) => (
              <div key={currency} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{CURRENCY_SYMBOLS[currency]}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{currency}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {CURRENCY_NAMES[currency]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                    {CURRENCY_SYMBOLS[currency]}{data.expenses.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    = {CURRENCY_SYMBOLS[baseCurrency]}{convertToBaseCurrency(data.expenses, currency).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exchange Rates Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Exchange Rates (Base: {baseCurrency})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Currency</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Name</th>
                <th className="text-right py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Rate</th>
                <th className="text-right py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Inverse</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(CURRENCY_NAMES).map(([code, name]) => (
                <tr key={code} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    {CURRENCY_SYMBOLS[code]} {code}
                  </td>
                  <td className="py-2 px-4 text-sm text-gray-600 dark:text-gray-400">
                    {name}
                  </td>
                  <td className="py-2 px-4 text-sm text-right text-gray-900 dark:text-gray-100">
                    {exchangeRates[baseCurrency]?.[code]?.toFixed(4) || '1.0000'}
                  </td>
                  <td className="py-2 px-4 text-sm text-right text-gray-900 dark:text-gray-100">
                    {exchangeRates[code]?.[baseCurrency]?.toFixed(4) || '1.0000'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MultiCurrency;
