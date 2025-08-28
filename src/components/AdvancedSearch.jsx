import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Calendar,
  DollarSign,
  Tag,
  X,
  Download,
  FileText,
  BarChart3,
  TrendingUp,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { format, parseISO, isWithinInterval, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { useData } from '../contexts/DataContext';

const AdvancedSearch = () => {
  const { transactions } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all', // all, income, expense
    category: 'all',
    dateRange: 'all', // all, this_month, last_month, last_3_months, custom
    amountRange: { min: '', max: '' },
    sortBy: 'date', // date, amount, category, description
    sortOrder: 'desc' // asc, desc
  });

  const [customDateRange, setCustomDateRange] = useState({
    start: '',
    end: ''
  });

  const [showFilters, setShowFilters] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // list, summary, chart

  // Get unique categories from transactions
  const categories = useMemo(() => {
    const cats = new Set();
    transactions.forEach(t => cats.add(t.category));
    return Array.from(cats).sort();
  }, [transactions]);

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        t.amount.toString().includes(query)
      );
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    // Date range filter
    const now = new Date();
    if (filters.dateRange !== 'all') {
      let startDate, endDate;

      switch (filters.dateRange) {
        case 'this_month':
          startDate = startOfMonth(now);
          endDate = endOfMonth(now);
          break;
        case 'last_month': {
          const lastMonth = subMonths(now, 1);
          startDate = startOfMonth(lastMonth);
          endDate = endOfMonth(lastMonth);
          break;
        }
        case 'last_3_months':
          startDate = startOfMonth(subMonths(now, 3));
          endDate = endOfMonth(now);
          break;
        case 'custom':
          if (customDateRange.start && customDateRange.end) {
            startDate = parseISO(customDateRange.start);
            endDate = parseISO(customDateRange.end);
          }
          break;
        default:
          break;
      }

      if (startDate && endDate) {
        filtered = filtered.filter(t => {
          if (!t.date) return false;
          const transactionDate = typeof t.date === 'string' ? parseISO(t.date) : new Date(t.date);
          return isWithinInterval(transactionDate, { start: startDate, end: endDate });
        });
      }
    }

    // Amount range filter
    if (filters.amountRange.min) {
      filtered = filtered.filter(t => Math.abs(t.amount) >= parseFloat(filters.amountRange.min));
    }
    if (filters.amountRange.max) {
      filtered = filtered.filter(t => Math.abs(t.amount) <= parseFloat(filters.amountRange.max));
    }

    // Sorting
    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (filters.sortBy) {
        case 'date':
          aValue = new Date(a.date);
          bValue = new Date(b.date);
          break;
        case 'amount':
          aValue = Math.abs(a.amount);
          bValue = Math.abs(b.amount);
          break;
        case 'category':
          aValue = a.category;
          bValue = b.category;
          break;
        case 'description':
          aValue = a.description;
          bValue = b.description;
          break;
        default:
          aValue = a.date;
          bValue = b.date;
      }

      if (filters.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [transactions, searchQuery, filters, customDateRange]);

  // Calculate search statistics
  const searchStats = useMemo(() => {
    const total = filteredTransactions.length;
    const income = filteredTransactions.filter(t => t.type === 'income');
    const expenses = filteredTransactions.filter(t => t.type === 'expense');

    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = Math.abs(expenses.reduce((sum, t) => sum + t.amount, 0));

    const avgTransaction = total > 0 ? (totalIncome - totalExpenses) / total : 0;

    // Category breakdown
    const categoryBreakdown = filteredTransactions.reduce((acc, t) => {
      if (!acc[t.category]) {
        acc[t.category] = { count: 0, amount: 0 };
      }
      acc[t.category].count++;
      acc[t.category].amount += t.amount;
      return acc;
    }, {});

    return {
      total,
      incomeCount: income.length,
      expenseCount: expenses.length,
      totalIncome,
      totalExpenses,
      netAmount: totalIncome - totalExpenses,
      avgTransaction,
      categoryBreakdown
    };
  }, [filteredTransactions]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleAmountRangeChange = (type, value) => {
    setFilters(prev => ({
      ...prev,
      amountRange: {
        ...prev.amountRange,
        [type]: value
      }
    }));
  };

  const clearFilters = () => {
    setFilters({
      type: 'all',
      category: 'all',
      dateRange: 'all',
      amountRange: { min: '', max: '' },
      sortBy: 'date',
      sortOrder: 'desc'
    });
    setCustomDateRange({ start: '', end: '' });
    setSearchQuery('');
  };

  const exportResults = () => {
    const csvContent = [
      ['Date', 'Description', 'Category', 'Type', 'Amount'],
      ...filteredTransactions.map(t => [
        t.date ? format(typeof t.date === 'string' ? parseISO(t.date) : new Date(t.date), 'yyyy-MM-dd') : '',
        t.description,
        t.category,
        t.type,
        t.amount.toFixed(2)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `search-results-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleTransactionSelection = (transactionId) => {
    setSelectedTransactions(prev =>
      prev.includes(transactionId)
        ? prev.filter(id => id !== transactionId)
        : [...prev, transactionId]
    );
  };

  const selectAllTransactions = () => {
    setSelectedTransactions(filteredTransactions.map(t => t.id));
  };

  const clearSelection = () => {
    setSelectedTransactions([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Search className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Advanced Search
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Find and analyze your financial transactions with powerful search and filtering
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setViewMode(viewMode === 'list' ? 'summary' : 'list')}
            className="btn-secondary"
          >
            {viewMode === 'list' ? <BarChart3 className="w-4 h-4 mr-2" /> : <FileText className="w-4 h-4 mr-2" />}
            {viewMode === 'list' ? 'Summary View' : 'List View'}
          </button>
          {filteredTransactions.length > 0 && (
            <button
              onClick={exportResults}
              className="btn-secondary"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions by description, category, or amount..."
              className="input-field pl-10 w-full"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary ${showFilters ? 'bg-primary-100 dark:bg-primary-900/20' : ''}`}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
              <option value="description">Description</option>
            </select>

            <button
              onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              {filters.sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Transaction Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expenses</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date Range
                </label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Time</option>
                  <option value="this_month">This Month</option>
                  <option value="last_month">Last Month</option>
                  <option value="last_3_months">Last 3 Months</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount Range
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.amountRange.min}
                    onChange={(e) => handleAmountRangeChange('min', e.target.value)}
                    className="input-field flex-1"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.amountRange.max}
                    onChange={(e) => handleAmountRangeChange('max', e.target.value)}
                    className="input-field flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Custom Date Range */}
            {filters.dateRange === 'custom' && (
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={customDateRange.start}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={customDateRange.end}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="input-field"
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex justify-between">
              <button onClick={clearFilters} className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Search Results Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Results Found</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {searchStats.total}
              </p>
            </div>
            <Search className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Amount</p>
              <p className={`text-2xl font-bold ${
                searchStats.netAmount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                ${searchStats.netAmount.toFixed(2)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Income Items</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {searchStats.incomeCount}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Expense Items</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {searchStats.expenseCount}
              </p>
            </div>
            <Tag className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>
      </div>

      {/* Search Results */}
      {viewMode === 'list' ? (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Search Results ({filteredTransactions.length})
            </h2>

            {filteredTransactions.length > 0 && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={selectedTransactions.length === filteredTransactions.length ? clearSelection : selectAllTransactions}
                  className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                >
                  {selectedTransactions.length === filteredTransactions.length ? 'Clear Selection' : 'Select All'}
                </button>
                {selectedTransactions.length > 0 && (
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedTransactions.length} selected
                  </span>
                )}
              </div>
            )}
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No transactions found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your search query or filters to find what you're looking for.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className={`flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-colors ${
                    selectedTransactions.includes(transaction.id)
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedTransactions.includes(transaction.id)}
                      onChange={() => toggleTransactionSelection(transaction.id)}
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500"
                    />

                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'income'
                        ? 'bg-green-100 dark:bg-green-900/20'
                        : 'bg-red-100 dark:bg-red-900/20'
                    }`}>
                      {transaction.type === 'income' ? (
                        <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Tag className="w-5 h-5 text-red-600 dark:text-red-400" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {transaction.description}
                        </h3>
                        <p className={`font-semibold ${
                          transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {transaction.category}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {transaction.date ? format(typeof transaction.date === 'string' ? parseISO(transaction.date) : new Date(transaction.date), 'MMM dd, yyyy') : 'No date'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        // Summary View
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Category Breakdown
            </h2>

            <div className="space-y-4">
              {Object.entries(searchStats.categoryBreakdown).map(([category, data]) => (
                <div key={category} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{category}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {data.count} transaction{data.count > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      data.amount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      ${Math.abs(data.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Search Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Total Transactions</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">{searchStats.total}</span>
              </div>

              <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Total Income</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  ${searchStats.totalIncome.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Total Expenses</span>
                <span className="font-semibold text-red-600 dark:text-red-400">
                  ${searchStats.totalExpenses.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Net Amount</span>
                <span className={`font-semibold ${
                  searchStats.netAmount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  ${searchStats.netAmount.toFixed(2)}
                </span>
              </div>

              {searchStats.total > 0 && (
                <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">Average Transaction</span>
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    ${searchStats.avgTransaction.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      {selectedTransactions.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="text-sm">
              {selectedTransactions.length} transaction{selectedTransactions.length > 1 ? 's' : ''} selected
            </span>
            <button className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30">
              Export Selected
            </button>
            <button className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30">
              Categorize
            </button>
            <button
              onClick={clearSelection}
              className="p-1 hover:bg-white/20 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearch;
