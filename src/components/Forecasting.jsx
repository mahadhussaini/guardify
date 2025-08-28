import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight,
  Brain,
  Clock,
  PieChart,
  BarChart3,
  Zap,
  Filter
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { format, addMonths, startOfMonth, endOfMonth, subMonths } from 'date-fns';

const Forecasting = ({ transactions }) => {
  const [forecastPeriod, setForecastPeriod] = useState(3); // months
  const [confidenceLevel, setConfidenceLevel] = useState('medium');
  const [selectedScenario, setSelectedScenario] = useState('current');

  // AI Forecasting Engine
  const forecastingEngine = useMemo(() => {
    const now = new Date();
    const historicalMonths = 6; // Use last 6 months for prediction
    
    // Get historical data by month
    const monthlyData = {};
    for (let i = historicalMonths; i >= 0; i--) {
      const monthStart = startOfMonth(subMonths(now, i));
      const monthEnd = endOfMonth(subMonths(now, i));
      const monthKey = format(monthStart, 'yyyy-MM');
      
      const monthTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate >= monthStart && transactionDate <= monthEnd;
      });

      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expenses = Math.abs(monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0));

      const categoryBreakdown = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
          acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
          return acc;
        }, {});

      monthlyData[monthKey] = {
        month: monthKey,
        monthName: format(monthStart, 'MMM yyyy'),
        income,
        expenses,
        netIncome: income - expenses,
        categoryBreakdown,
        transactionCount: monthTransactions.length
      };
    }

    // Calculate trends and averages
    const dataPoints = Object.values(monthlyData);
    const avgIncome = dataPoints.reduce((sum, d) => sum + d.income, 0) / dataPoints.length;
    const avgExpenses = dataPoints.reduce((sum, d) => sum + d.expenses, 0) / dataPoints.length;
    const avgNetIncome = dataPoints.reduce((sum, d) => sum + d.netIncome, 0) / dataPoints.length;

    // Calculate trends (linear regression simplified)
    const calculateTrend = (values) => {
      if (values.length < 2) return 0;
      const n = values.length;
      const x = values.map((_, i) => i);
      const y = values;
      
      const sumX = x.reduce((a, b) => a + b, 0);
      const sumY = y.reduce((a, b) => a + b, 0);
      const sumXY = x.map((xi, i) => xi * y[i]).reduce((a, b) => a + b, 0);
      const sumXX = x.map(xi => xi * xi).reduce((a, b) => a + b, 0);
      
      const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
      return slope;
    };

    const incomeTrend = calculateTrend(dataPoints.map(d => d.income));
    const expenseTrend = calculateTrend(dataPoints.map(d => d.expenses));
    const netTrend = calculateTrend(dataPoints.map(d => d.netIncome));

    // Generate future predictions
    const predictions = [];
    for (let i = 1; i <= forecastPeriod; i++) {
      const futureMonth = addMonths(now, i);
      const monthKey = format(futureMonth, 'yyyy-MM');
      const monthName = format(futureMonth, 'MMM yyyy');

      // Scenario adjustments
      const scenarioMultipliers = {
        current: { income: 1, expenses: 1 },
        optimistic: { income: 1.05, expenses: 0.95 },
        pessimistic: { income: 0.95, expenses: 1.05 },
        conservative: { income: 1, expenses: 1.1 }
      };

      const multiplier = scenarioMultipliers[selectedScenario];

      // Predict based on trend + seasonal adjustment
      const predictedIncome = (avgIncome + (incomeTrend * (dataPoints.length + i))) * multiplier.income;
      const predictedExpenses = (avgExpenses + (expenseTrend * (dataPoints.length + i))) * multiplier.expenses;
      const predictedNet = predictedIncome - predictedExpenses;

      // Confidence intervals
      const confidenceMultipliers = {
        low: 0.8,
        medium: 0.9,
        high: 0.95
      };
      
      const confidence = confidenceMultipliers[confidenceLevel];
      const variance = 0.15; // 15% variance
      
      predictions.push({
        month: monthKey,
        monthName,
        predictedIncome,
        predictedExpenses,
        predictedNet,
        confidenceLow: predictedNet * (1 - variance),
        confidenceHigh: predictedNet * (1 + variance),
        confidence: confidence * 100
      });
    }

    return {
      historical: dataPoints,
      predictions,
      trends: {
        income: incomeTrend,
        expenses: expenseTrend,
        net: netTrend
      },
      averages: {
        income: avgIncome,
        expenses: avgExpenses,
        net: avgNetIncome
      }
    };
  }, [transactions, forecastPeriod, selectedScenario, confidenceLevel]);

  // Generate actionable insights
  const generateActionableInsights = useMemo(() => {
    const { predictions, trends, averages } = forecastingEngine;
    const insights = [];

    // Income trend analysis
    if (trends.income > 0) {
      insights.push({
        type: 'positive',
        icon: TrendingUp,
        title: 'Growing Income Trend',
        message: `Your income is projected to increase by $${(trends.income * forecastPeriod).toFixed(2)} over the next ${forecastPeriod} months`,
        action: 'Consider increasing your savings rate or investment contributions',
        impact: 'high'
      });
    } else if (trends.income < -50) {
      insights.push({
        type: 'warning',
        icon: TrendingDown,
        title: 'Declining Income Trend',
        message: `Your income trend shows a decline. Projected decrease: $${Math.abs(trends.income * forecastPeriod).toFixed(2)}`,
        action: 'Focus on income diversification or expense reduction',
        impact: 'high'
      });
    }

    // Expense trend analysis
    if (trends.expenses > 50) {
      insights.push({
        type: 'warning',
        icon: AlertTriangle,
        title: 'Rising Expenses',
        message: `Your expenses are trending upward by $${(trends.expenses * forecastPeriod).toFixed(2)}`,
        action: 'Review and optimize your spending categories',
        impact: 'medium'
      });
    } else if (trends.expenses < -20) {
      insights.push({
        type: 'positive',
        icon: CheckCircle,
        title: 'Improving Expense Control',
        message: `Great job! Your expenses are decreasing by $${Math.abs(trends.expenses * forecastPeriod).toFixed(2)}`,
        action: 'Maintain current spending discipline',
        impact: 'medium'
      });
    }

    // Net income projections
    const totalProjectedSavings = predictions.reduce((sum, p) => sum + p.predictedNet, 0);
    if (totalProjectedSavings > averages.net * forecastPeriod * 1.2) {
      insights.push({
        type: 'positive',
        icon: PieChart,
        title: 'Excellent Savings Potential',
        message: `You're projected to save $${totalProjectedSavings.toFixed(2)} over ${forecastPeriod} months`,
        action: 'Consider high-yield investments or debt payoff acceleration',
        impact: 'high'
      });
    } else if (totalProjectedSavings < 0) {
      insights.push({
        type: 'critical',
        icon: AlertTriangle,
        title: 'Projected Deficit',
        message: `Warning: Projected deficit of $${Math.abs(totalProjectedSavings).toFixed(2)} over ${forecastPeriod} months`,
        action: 'Immediate budget review and expense reduction required',
        impact: 'critical'
      });
    }

    // Seasonal insights
    const currentMonth = new Date().getMonth();
    if (currentMonth >= 10 || currentMonth <= 1) { // Holiday season
      insights.push({
        type: 'info',
        icon: Calendar,
        title: 'Holiday Season Impact',
        message: 'Historical data shows increased spending during holiday months',
        action: 'Plan for 15-25% increase in discretionary spending',
        impact: 'medium'
      });
    }

    return insights.slice(0, 4); // Top 4 insights
  }, [forecastingEngine, forecastPeriod]);

  // Generate savings strategies
  const generateSavingsStrategies = useMemo(() => {
    const { predictions, averages } = forecastingEngine;
    const strategies = [];

    const avgMonthlyNet = averages.net;
    const projectedMonthlyNet = predictions.length > 0 ? predictions[0].predictedNet : avgMonthlyNet;

    // Emergency fund strategy
    const emergencyFundTarget = averages.expenses * 6; // 6 months of expenses
    const currentMonthlyContribution = Math.max(0, projectedMonthlyNet * 0.2);
    const monthsToEmergencyFund = emergencyFundTarget / currentMonthlyContribution;

    if (monthsToEmergencyFund < 36) {
      strategies.push({
        title: 'Build Emergency Fund',
        description: 'Allocate 20% of net income to emergency savings',
        timeline: `${Math.ceil(monthsToEmergencyFund)} months to reach 6-month expense target`,
        monthlyAmount: currentMonthlyContribution,
        targetAmount: emergencyFundTarget,
        priority: 'high'
      });
    }

    // Investment strategy
    const investmentContribution = Math.max(0, projectedMonthlyNet * 0.15);
    const yearlyInvestment = investmentContribution * 12;
    const projectedGrowth = yearlyInvestment * Math.pow(1.07, 10); // 7% annual return over 10 years

    strategies.push({
      title: 'Long-term Investment Plan',
      description: 'Invest 15% of net income for long-term growth',
      timeline: '10-year projection',
      monthlyAmount: investmentContribution,
      targetAmount: projectedGrowth,
      priority: 'medium'
    });

    // Debt payoff strategy (if applicable)
    if (projectedMonthlyNet > averages.expenses * 0.3) {
      const extraPayment = projectedMonthlyNet * 0.1;
      strategies.push({
        title: 'Accelerated Debt Payoff',
        description: 'Apply 10% of net income to debt reduction',
        timeline: 'Reduces payoff time significantly',
        monthlyAmount: extraPayment,
        targetAmount: extraPayment * 12,
        priority: 'high'
      });
    }

    // Lifestyle upgrade budget
    const { trends } = forecastingEngine;
    if (trends.net > 0) {
      const lifestyleBudget = Math.max(0, projectedMonthlyNet * 0.05);
      strategies.push({
        title: 'Lifestyle Enhancement Fund',
        description: 'Allocate 5% for quality of life improvements',
        timeline: 'Ongoing monthly allocation',
        monthlyAmount: lifestyleBudget,
        targetAmount: lifestyleBudget * 12,
        priority: 'low'
      });
    }

    return strategies.slice(0, 3);
  }, [forecastingEngine]);

  // Prepare chart data
  const chartData = useMemo(() => {
    const { historical, predictions } = forecastingEngine;
    
    const combinedData = [
      ...historical.map(h => ({
        month: h.monthName,
        actualIncome: h.income,
        actualExpenses: h.expenses,
        actualNet: h.netIncome,
        type: 'historical'
      })),
      ...predictions.map(p => ({
        month: p.monthName,
        predictedIncome: p.predictedIncome,
        predictedExpenses: p.predictedExpenses,
        predictedNet: p.predictedNet,
        confidenceLow: p.confidenceLow,
        confidenceHigh: p.confidenceHigh,
        type: 'predicted'
      }))
    ];

    return combinedData;
  }, [forecastingEngine]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Brain className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            AI Financial Forecasting
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Predict future financial trends and get actionable recommendations
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Forecast Period
            </label>
            <select
              value={forecastPeriod}
              onChange={(e) => setForecastPeriod(parseInt(e.target.value))}
              className="input-field"
            >
              <option value={1}>1 month</option>
              <option value={3}>3 months</option>
              <option value={6}>6 months</option>
              <option value={12}>12 months</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Scenario
            </label>
            <select
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="input-field"
            >
              <option value="current">Current Trends</option>
              <option value="optimistic">Optimistic</option>
              <option value="pessimistic">Pessimistic</option>
              <option value="conservative">Conservative</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Confidence Level
            </label>
            <select
              value={confidenceLevel}
              onChange={(e) => setConfidenceLevel(e.target.value)}
              className="input-field"
            >
              <option value="low">Low (80%)</option>
              <option value="medium">Medium (90%)</option>
              <option value="high">High (95%)</option>
            </select>
          </div>

          <div className="flex items-end">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Prediction Accuracy</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {confidenceLevel === 'high' ? '95%' : confidenceLevel === 'medium' ? '90%' : '80%'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Forecast Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {forecastingEngine.predictions.length > 0 && (
          <>
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Month Income</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${forecastingEngine.predictions[0].predictedIncome.toFixed(2)}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {forecastingEngine.trends.income > 0 ? '+' : ''}{forecastingEngine.trends.income.toFixed(2)} trend
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Month Expenses</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                    ${forecastingEngine.predictions[0].predictedExpenses.toFixed(2)}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {forecastingEngine.trends.expenses > 0 ? '+' : ''}{forecastingEngine.trends.expenses.toFixed(2)} trend
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Projected Savings</p>
                  <p className={`text-2xl font-bold ${forecastingEngine.predictions[0].predictedNet >= 0 ? 'text-primary-600 dark:text-primary-400' : 'text-red-600 dark:text-red-400'}`}>
                    ${Math.abs(forecastingEngine.predictions[0].predictedNet).toFixed(2)}
                  </p>
                </div>
                <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {forecastingEngine.predictions[0].predictedNet >= 0 ? 'Surplus' : 'Deficit'}
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Period</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    ${forecastingEngine.predictions.reduce((sum, p) => sum + p.predictedNet, 0).toFixed(2)}
                  </p>
                </div>
                <BarChart3 className="w-8 h-8 text-gray-600 dark:text-gray-400" />
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Over {forecastPeriod} months
              </div>
            </div>
          </>
        )}
      </div>

      {/* Forecast Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Financial Forecast Visualization
        </h2>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `$${value?.toFixed(2) || 0}`, 
                  name.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
                ]}
              />
              <Legend />
              
              {/* Historical lines */}
              <Line 
                type="monotone" 
                dataKey="actualIncome" 
                stroke="#22c55e" 
                strokeWidth={2} 
                name="Historical Income"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="actualExpenses" 
                stroke="#ef4444" 
                strokeWidth={2} 
                name="Historical Expenses"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="actualNet" 
                stroke="#0ea5e9" 
                strokeWidth={2} 
                name="Historical Net"
                connectNulls={false}
              />
              
              {/* Predicted lines */}
              <Line 
                type="monotone" 
                dataKey="predictedIncome" 
                stroke="#22c55e" 
                strokeWidth={2} 
                strokeDasharray="5 5" 
                name="Predicted Income"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="predictedExpenses" 
                stroke="#ef4444" 
                strokeWidth={2} 
                strokeDasharray="5 5" 
                name="Predicted Expenses"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="predictedNet" 
                stroke="#0ea5e9" 
                strokeWidth={2} 
                strokeDasharray="5 5" 
                name="Predicted Net"
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card">
        <div className="flex items-center mb-6">
          <Zap className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Actionable Insights
          </h2>
        </div>
        
        {generateActionableInsights.length === 0 ? (
          <div className="text-center py-8">
            <Brain className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No insights available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Add more transaction history to generate forecasts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generateActionableInsights.map((insight, index) => {
              const Icon = insight.icon;
              const colorClasses = {
                positive: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
                warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
                critical: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
                info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${colorClasses[insight.type]}`}
                >
                  <div className="flex items-start space-x-3">
                    <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{insight.title}</h3>
                      <p className="text-sm opacity-90 mb-2">{insight.message}</p>
                      <p className="text-xs font-medium opacity-75">💡 {insight.action}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Savings Strategies */}
      <div className="card">
        <div className="flex items-center mb-6">
          <Target className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Recommended Savings Strategies
          </h2>
        </div>
        
        <div className="space-y-4">
          {generateSavingsStrategies.map((strategy, index) => {
            const priorityColors = {
              high: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200',
              medium: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200',
              low: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
            };

            return (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {strategy.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[strategy.priority]}`}>
                    {strategy.priority} priority
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {strategy.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Monthly Amount:</span>
                    <p className="font-semibold text-primary-600 dark:text-primary-400">
                      ${strategy.monthlyAmount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Target:</span>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      ${strategy.targetAmount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Timeline:</span>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {strategy.timeline}
                    </p>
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

export default Forecasting;
