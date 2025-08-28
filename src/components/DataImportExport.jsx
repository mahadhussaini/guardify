import React, { useState, useRef } from 'react';
import {
  Upload,
  Download,
  FileText,
  AlertCircle,
  CheckCircle,
  X,
  Settings,
  CreditCard,
  Building,
  RefreshCw
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const DataImportExport = ({ onClose }) => {
  const { transactions, budgets, addTransaction, addBudget } = useData();
  const { user } = useAuth();
  const fileInputRef = useRef(null);
  const [importType, setImportType] = useState('transactions');
  const [importStatus, setImportStatus] = useState(null);
  const [importResults, setImportResults] = useState(null);
  const [isImporting, setIsImporting] = useState(false);


  const supportedBanks = [
    { id: 'chase', name: 'Chase', logo: '🏦', supported: true },
    { id: 'bank_of_america', name: 'Bank of America', logo: '🏦', supported: true },
    { id: 'wells_fargo', name: 'Wells Fargo', logo: '🏦', supported: true },
    { id: 'citi', name: 'Citibank', logo: '🏦', supported: true },
    { id: 'capital_one', name: 'Capital One', logo: '🏦', supported: false },
    { id: 'discover', name: 'Discover', logo: '🏦', supported: false },
  ];

  const exportFormats = [
    { id: 'csv', name: 'CSV', description: 'Compatible with Excel and most spreadsheet software' },
    { id: 'json', name: 'JSON', description: 'Developer-friendly format for data analysis' },
    { id: 'pdf', name: 'PDF Report', description: 'Professional formatted financial report' }
  ];

  const csvTemplates = {
    transactions: `Date,Description,Amount,Category,Type
2024-01-15,Grocery Shopping,-85.32,Groceries,expense
2024-01-01,Monthly Salary,3500.00,Salary,income
2024-01-10,Movie Tickets,-45.99,Entertainment,expense`,

    budgets: `Category,Limit,Spent
Groceries,400,285.32
Entertainment,200,145.99
Transportation,300,89.50
Dining,250,178.20`
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsImporting(true);
    setImportStatus('processing');
    setImportResults(null);

    try {
      const text = await file.text();
      const result = await processImportData(text, importType);
      setImportResults(result);
      setImportStatus(result.success ? 'success' : 'error');
    } catch (error) {
      setImportStatus('error');
      setImportResults({
        success: false,
        message: 'Failed to process file. Please check the format and try again.',
        error: error.message
      });
    } finally {
      setIsImporting(false);
    }
  };

  const processImportData = (text, type) => {
    return new Promise((resolve) => {
      const lines = text.split('\n').filter(line => line.trim());
      if (lines.length < 2) {
        resolve({
          success: false,
          message: 'File appears to be empty or invalid.'
        });
        return;
      }

      const headers = lines[0].split(',').map(h => h.trim());
      const data = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((header, index) => {
          obj[header.toLowerCase()] = values[index] || '';
        });
        return obj;
      });

      if (type === 'transactions') {
        processTransactionImport(data, resolve);
      } else if (type === 'budgets') {
        processBudgetImport(data, resolve);
      }
    });
  };

  const processTransactionImport = (data, resolve) => {
    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    data.forEach((row, index) => {
      try {
        const transaction = {
          amount: parseFloat(row.amount || row.Amount),
          description: row.description || row.Description || `Imported Transaction ${index + 1}`,
          category: row.category || row.Category || 'Other',
          date: row.date || row.Date || new Date().toISOString().split('T')[0],
          type: (row.type || row.Type || 'expense').toLowerCase()
        };

        if (isNaN(transaction.amount) || transaction.amount === 0) {
          throw new Error('Invalid amount');
        }

        if (!transaction.description || !transaction.category) {
          throw new Error('Missing required fields');
        }

        // Convert to proper format
        if (transaction.type === 'expense') {
          transaction.amount = -Math.abs(transaction.amount);
        }

        addTransaction({
          ...transaction,
          date: new Date(transaction.date).toISOString().split('T')[0]
        });

        successCount++;
      } catch (error) {
        errorCount++;
        errors.push(`Row ${index + 2}: ${error.message}`);
      }
    });

    resolve({
      success: errorCount === 0,
      message: `Imported ${successCount} transactions${errorCount > 0 ? ` with ${errorCount} errors` : ''}`,
      successCount,
      errorCount,
      errors: errors.slice(0, 5) // Show first 5 errors
    });
  };

  const processBudgetImport = (data, resolve) => {
    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    data.forEach((row, index) => {
      try {
        const budget = {
          category: row.category || row.Category,
          limit: parseFloat(row.limit || row.Limit),
          spent: parseFloat(row.spent || row.Spent || 0)
        };

        if (!budget.category) {
          throw new Error('Missing category');
        }

        if (isNaN(budget.limit) || budget.limit <= 0) {
          throw new Error('Invalid budget limit');
        }

        addBudget(budget);
        successCount++;
      } catch (error) {
        errorCount++;
        errors.push(`Row ${index + 2}: ${error.message}`);
      }
    });

    resolve({
      success: errorCount === 0,
      message: `Imported ${successCount} budgets${errorCount > 0 ? ` with ${errorCount} errors` : ''}`,
      successCount,
      errorCount,
      errors: errors.slice(0, 5)
    });
  };

  const exportData = (format) => {
    let content = '';
    let filename = '';
    let mimeType = '';

    switch (format) {
      case 'csv':
        content = convertToCSV(transactions);
        filename = `desaign-transactions-${new Date().toISOString().split('T')[0]}.csv`;
        mimeType = 'text/csv';
        break;
      case 'json':
        content = JSON.stringify({
          transactions,
          budgets,
          exportDate: new Date().toISOString(),
          user: user?.name
        }, null, 2);
        filename = `desaign-data-${new Date().toISOString().split('T')[0]}.json`;
        mimeType = 'application/json';
        break;
      default:
        return;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const convertToCSV = (data) => {
    if (!data || data.length === 0) return '';

    const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
    const csvRows = [
      headers.join(','),
      ...data.map(row => [
        row.date,
        `"${row.description}"`,
        row.amount,
        row.category,
        row.type
      ].join(','))
    ];

    return csvRows.join('\n');
  };

  const downloadTemplate = (type) => {
    const content = csvTemplates[type];
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desaign-${type}-template.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Data Import & Export
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Import Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Import Data
              </h3>

              {/* Import Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  What would you like to import?
                </label>
                <select
                  value={importType}
                  onChange={(e) => setImportType(e.target.value)}
                  className="input-field"
                >
                  <option value="transactions">Transaction History</option>
                  <option value="budgets">Budget Categories</option>
                </select>
              </div>

              {/* Bank Connections */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Connect Your Bank Account
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Securely connect your bank accounts to automatically import transactions.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {supportedBanks.map((bank) => (
                    <button
                      key={bank.id}
                      onClick={() => alert(`${bank.name} integration coming soon!`)}
                      disabled={!bank.supported}
                      className={`p-3 border rounded-lg text-left transition-colors ${
                        bank.supported
                          ? 'border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400'
                          : 'border-gray-100 dark:border-gray-700 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{bank.logo}</span>
                        <span className="text-sm font-medium">{bank.name}</span>
                        {!bank.supported && (
                          <span className="text-xs text-gray-500">Coming Soon</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Manual Import */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Manual Import
                </h4>

                <div className="space-y-4">
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isImporting}
                      className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white disabled:text-gray-500 dark:disabled:text-gray-400 py-3 px-4 rounded-lg transition-colors"
                    >
                      {isImporting ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <Upload className="w-5 h-5" />
                      )}
                      <span>{isImporting ? 'Importing...' : 'Choose CSV File'}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => downloadTemplate(importType)}
                    className="w-full flex items-center justify-center space-x-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Download Template</span>
                  </button>
                </div>
              </div>

              {/* Import Status */}
              {importStatus && (
                <div className={`p-4 rounded-lg border ${
                  importStatus === 'success'
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : importStatus === 'error'
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                    : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                }`}>
                  <div className="flex items-start space-x-3">
                    {importStatus === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : importStatus === 'error' ? (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5 animate-spin" />
                    )}

                    <div className="flex-1">
                      <h4 className={`font-medium ${
                        importStatus === 'success' ? 'text-green-900 dark:text-green-100' :
                        importStatus === 'error' ? 'text-red-900 dark:text-red-100' :
                        'text-blue-900 dark:text-blue-100'
                      }`}>
                        {importStatus === 'success' ? 'Import Successful' :
                         importStatus === 'error' ? 'Import Failed' :
                         'Processing...'}
                      </h4>

                      {importResults && (
                        <div className="mt-2">
                          <p className="text-sm">{importResults.message}</p>
                          {importResults.successCount > 0 && (
                            <p className="text-sm text-green-600 dark:text-green-400">
                              ✅ {importResults.successCount} items imported successfully
                            </p>
                          )}
                          {importResults.errorCount > 0 && (
                            <div className="mt-2">
                              <p className="text-sm text-red-600 dark:text-red-400">
                                ❌ {importResults.errorCount} items failed to import
                              </p>
                              {importResults.errors && importResults.errors.length > 0 && (
                                <details className="mt-2">
                                  <summary className="text-sm cursor-pointer text-red-600 dark:text-red-400">
                                    Show errors
                                  </summary>
                                  <ul className="mt-2 space-y-1">
                                    {importResults.errors.map((error, index) => (
                                      <li key={index} className="text-xs text-red-500 dark:text-red-400">
                                        • {error}
                                      </li>
                                    ))}
                                  </ul>
                                </details>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Export Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Export Data
              </h3>

              {/* Export Options */}
              <div className="space-y-4 mb-6">
                {exportFormats.map((format) => (
                  <div key={format.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        {format.name}
                      </h4>
                      <button
                        onClick={() => exportData(format.id)}
                        className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-3 py-2 rounded text-sm transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {format.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Export Summary */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Your Data Summary
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Transactions</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {transactions.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Budget Categories</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {budgets.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Date Range</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {transactions.length > 0 ? `${Math.min(...transactions.map(t => new Date(t.date).getFullYear()))} - ${new Date().getFullYear()}` : 'No data'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      Security & Privacy
                    </h4>
                    <p className="text-xs text-blue-800 dark:text-blue-200 mt-1">
                      Your financial data is processed locally and never stored on external servers.
                      All exports are generated in your browser for maximum privacy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataImportExport;
