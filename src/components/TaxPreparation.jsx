import React, { useState, useMemo } from 'react';
import {
  Calculator,
  FileText,
  Download,
  AlertCircle,
  CheckCircle,
  DollarSign,
  Receipt,
  TrendingUp,
  Calendar,
  Target,
  Lightbulb,
  BookOpen
} from 'lucide-react';
import { startOfYear, endOfYear, isWithinInterval } from 'date-fns';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const TaxPreparation = () => {
  const { transactions } = useData();
  const { user } = useAuth();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const currentYear = new Date().getFullYear();
  const availableYears = Array.from({ length: 5 }, (_, i) => currentYear - i);

  // Tax calculations and data organization
  const taxData = useMemo(() => {
    const yearStart = startOfYear(new Date(selectedYear, 0, 1));
    const yearEnd = endOfYear(new Date(selectedYear, 0, 1));

    const yearTransactions = transactions.filter(t =>
      isWithinInterval(new Date(t.date), { start: yearStart, end: yearEnd })
    );

    // Income calculations
    const incomeTransactions = yearTransactions.filter(t => t.type === 'income');
    const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);

    // Expense calculations by category
    const expensesByCategory = yearTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
      }, {});

    // Tax-deductible categories
    const deductibleCategories = {
      'Home Office': {
        amount: expensesByCategory['Home Office'] || 0,
        description: 'Home office expenses',
        deduction: 'Business use percentage',
        limit: 'Unreimbursed employee expenses'
      },
      'Transportation': {
        amount: expensesByCategory['Transportation'] || 0,
        description: 'Business mileage and vehicle expenses',
        deduction: 'Standard mileage rate or actual expenses',
        limit: 'Subject to business use percentage'
      },
      'Health': {
        amount: expensesByCategory['Health'] || 0,
        description: 'Medical and dental expenses',
        deduction: 'Above 7.5% of AGI for self-employed',
        limit: 'No limit for itemizers'
      },
      'Education': {
        amount: expensesByCategory['Education'] || 0,
        description: 'Educational expenses',
        deduction: 'Student loan interest, tuition credits',
        limit: 'Various limits apply'
      },
      'Charitable Donations': {
        amount: expensesByCategory['Charitable Donations'] || 0,
        description: 'Cash and non-cash donations',
        deduction: 'Up to 60% of AGI for cash donations',
        limit: 'Documentation required'
      }
    };

    // Tax brackets (simplified 2024 single filer)
    const taxBrackets = [
      { min: 0, max: 11000, rate: 10, description: '10% on first $11,000' },
      { min: 11000, max: 44725, rate: 12, description: '12% on $11,001-$44,725' },
      { min: 44725, max: 95375, rate: 22, description: '22% on $44,726-$95,375' },
      { min: 95375, max: 182100, rate: 24, description: '24% on $95,376-$182,100' },
      { min: 182100, max: 231250, rate: 32, description: '32% on $182,101-$231,250' },
      { min: 231250, max: 578125, rate: 35, description: '35% on $231,251-$578,125' },
      { min: 578125, max: Infinity, rate: 37, description: '37% on amounts over $578,125' }
    ];

    // Calculate estimated tax liability
    let taxableIncome = totalIncome;
    let totalTax = 0;
    let marginalRate = 0;

    for (const bracket of taxBrackets) {
      if (taxableIncome > bracket.min) {
        const taxableInBracket = Math.min(taxableIncome - bracket.min, bracket.max - bracket.min);
        if (taxableInBracket > 0) {
          totalTax += taxableInBracket * (bracket.rate / 100);
          marginalRate = bracket.rate;
        }
      }
    }

    // Standard deduction (2024)
    const standardDeduction = 14600; // Single filer
    const taxableIncomeAfterDeductions = Math.max(0, taxableIncome - standardDeduction);

    // Calculate effective tax rate
    const effectiveTaxRate = taxableIncome > 0 ? (totalTax / taxableIncome) * 100 : 0;

    // Tax-saving opportunities
    const taxSavingOpportunities = [
      {
        title: 'Maximize Retirement Contributions',
        description: 'Contribute to traditional IRA or 401(k) for tax deductions',
        potentialSavings: Math.min(taxableIncome * 0.22, 23000), // 22% marginal rate, $23k limit
        category: 'retirement'
      },
      {
        title: 'Health Savings Account (HSA)',
        description: 'Triple tax advantage: deductible contributions, tax-free growth, tax-free withdrawals',
        potentialSavings: 8000, // 2024 limit for family coverage
        category: 'health'
      },
      {
        title: 'Energy-Efficient Home Improvements',
        description: 'Solar panels, energy-efficient windows, and insulation may qualify for tax credits',
        potentialSavings: 8000, // Estimated credit amount
        category: 'home'
      },
      {
        title: 'Charitable Contributions',
        description: 'Donations to qualified charities are tax-deductible',
        potentialSavings: Math.min(taxableIncome * 0.22, 10000),
        category: 'charity'
      }
    ];

    return {
      summary: {
        totalIncome,
        totalExpenses: Object.values(expensesByCategory).reduce((a, b) => a + b, 0),
        taxableIncome: taxableIncomeAfterDeductions,
        estimatedTax: totalTax,
        effectiveTaxRate,
        marginalRate,
        standardDeduction
      },
      deductions: deductibleCategories,
      taxBrackets,
      savingOpportunities: taxSavingOpportunities,
      transactions: yearTransactions,
      incomeBreakdown: incomeTransactions.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {})
    };
  }, [transactions, selectedYear]);

  const exportTaxReport = () => {
    const reportData = {
      taxYear: selectedYear,
      taxpayer: user?.name,
      summary: taxData.summary,
      deductions: taxData.deductions,
      taxSavingOpportunities: taxData.savingOpportunities,
      generatedDate: new Date().toISOString(),
      disclaimer: 'This is an estimate for informational purposes only. Consult a tax professional for accurate tax advice.'
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tax-report-${selectedYear}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Calculator className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Tax Preparation
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Organize your finances for tax season with AI-powered insights
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="input-field"
          >
            {availableYears.map(year => (
              <option key={year} value={year}>{year} Tax Year</option>
            ))}
          </select>

          <button
            onClick={exportTaxReport}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Tax Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatCurrency(taxData.summary.totalIncome)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taxable Income</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(taxData.summary.taxableIncome)}
              </p>
            </div>
            <Calculator className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Estimated Tax</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {formatCurrency(taxData.summary.estimatedTax)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Effective Rate</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {taxData.summary.effectiveTaxRate.toFixed(1)}%
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tax Calculations */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Tax Calculations ({selectedYear})
          </h2>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Income Summary
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Gross Income</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {formatCurrency(taxData.summary.totalIncome)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Standard Deduction</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    -{formatCurrency(taxData.summary.standardDeduction)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-2">
                  <span className="font-medium text-gray-900 dark:text-gray-100">Taxable Income</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {formatCurrency(taxData.summary.taxableIncome)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Estimated Tax Liability
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Federal Income Tax</span>
                  <span className="font-medium text-red-600 dark:text-red-400">
                    {formatCurrency(taxData.summary.estimatedTax)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Effective Tax Rate</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {taxData.summary.effectiveTaxRate.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Marginal Tax Rate</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {taxData.summary.marginalRate}%
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    Important Disclaimer
                  </h4>
                  <p className="text-xs text-blue-800 dark:text-blue-200 mt-1">
                    This is an estimate based on 2024 tax rates and simplified calculations.
                    Consult a tax professional for accurate tax advice and filing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tax Deductions */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Potential Deductions
          </h2>

          <div className="space-y-3">
            {Object.entries(taxData.deductions).map(([category, data]) => (
              <div key={category} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">{category}</h3>
                  <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                    {formatCurrency(data.amount)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{data.description}</p>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  <p><strong>Deduction:</strong> {data.deduction}</p>
                  <p><strong>Limit:</strong> {data.limit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              <p className="text-sm text-green-800 dark:text-green-200">
                <strong>Track these expenses</strong> throughout the year to maximize your deductions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tax-Saving Opportunities */}
      <div className="card">
        <div className="flex items-center mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Tax-Saving Opportunities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {taxData.savingOpportunities.map((opportunity, index) => (
            <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {opportunity.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {opportunity.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  Potential Savings: {formatCurrency(opportunity.potentialSavings)}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  opportunity.category === 'retirement' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200' :
                  opportunity.category === 'health' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200' :
                  opportunity.category === 'home' ? 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200' :
                  'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200'
                }`}>
                  {opportunity.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tax Checklist */}
      <div className="card">
        <div className="flex items-center mb-4">
          <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Tax Preparation Checklist
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Documents to Gather
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>W-2 forms from all employers</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>1099 forms for freelance income</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Receipts for deductible expenses</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Investment statements (1099-B, 1099-DIV)</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Property tax statements</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Student loan interest statements</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Action Items
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Review and organize all tax documents</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Calculate estimated tax payments if needed</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Consider tax-loss harvesting</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Review retirement account contributions</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Check eligibility for tax credits</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Consult with tax professional</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxPreparation;
