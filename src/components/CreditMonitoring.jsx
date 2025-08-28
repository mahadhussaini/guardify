import React, { useState, useMemo } from 'react';
import {
  CreditCard,
  TrendingUp,
  TrendingDown,
  Target,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Award,
  BarChart3,
  Calendar,
  DollarSign,
  Shield,
  Lightbulb,
  Info
} from 'lucide-react';
import { format, subMonths, addMonths } from 'date-fns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const CreditMonitoring = () => {
  const [creditScore, setCreditScore] = useState(725);
  const [scoreHistory, setScoreHistory] = useState([
    { date: subMonths(new Date(), 6), score: 695 },
    { date: subMonths(new Date(), 5), score: 710 },
    { date: subMonths(new Date(), 4), score: 705 },
    { date: subMonths(new Date(), 3), score: 720 },
    { date: subMonths(new Date(), 2), score: 715 },
    { date: subMonths(new Date(), 1), score: 730 },
    { date: new Date(), score: 725 }
  ]);

  const [creditFactors] = useState({
    paymentHistory: { score: 85, weight: 35, status: 'excellent' },
    creditUtilization: { score: 75, weight: 30, status: 'good' },
    creditAge: { score: 90, weight: 15, status: 'excellent' },
    creditMix: { score: 60, weight: 10, status: 'fair' },
    newCredit: { score: 95, weight: 10, status: 'excellent' }
  });

  const [creditCards] = useState([
    {
      id: '1',
      name: 'Chase Freedom Unlimited',
      limit: 10000,
      balance: 2500,
      dueDate: addMonths(new Date(), 0).getDate(),
      interestRate: 24.99,
      lastPayment: subMonths(new Date(), 0).getDate()
    },
    {
      id: '2',
      name: 'Capital One Platinum',
      limit: 5000,
      balance: 1200,
      dueDate: addMonths(new Date(), 0).getDate(),
      interestRate: 26.99,
      lastPayment: subMonths(new Date(), 0).getDate()
    },
    {
      id: '3',
      name: 'Discover Cashback',
      limit: 3000,
      balance: 450,
      dueDate: addMonths(new Date(), 0).getDate(),
      interestRate: 22.99,
      lastPayment: subMonths(new Date(), 0).getDate()
    }
  ]);

  const [improvementTips, setImprovementTips] = useState([
    {
      id: '1',
      title: 'Pay Down Credit Card Balances',
      description: 'Reduce your credit utilization by paying down balances',
      impact: 'High',
      effort: 'Medium',
      timeframe: '1-3 months',
      completed: false,
      category: 'utilization'
    },
    {
      id: '2',
      title: 'Increase Credit Mix',
      description: 'Apply for a secured credit card to diversify your credit types',
      impact: 'Medium',
      effort: 'Low',
      timeframe: '1-2 weeks',
      completed: false,
      category: 'mix'
    },
    {
      id: '3',
      title: 'Set Up Automatic Payments',
      description: 'Never miss a payment with automatic bill pay',
      impact: 'High',
      effort: 'Low',
      timeframe: '1 week',
      completed: true,
      category: 'payment'
    },
    {
      id: '4',
      title: 'Keep Oldest Account Open',
      description: 'Maintain your longest credit account to improve credit age',
      impact: 'Medium',
      effort: 'Low',
      timeframe: 'Ongoing',
      completed: false,
      category: 'age'
    }
  ]);

  // Calculate credit utilization
  const creditUtilization = useMemo(() => {
    const totalLimit = creditCards.reduce((sum, card) => sum + card.limit, 0);
    const totalBalance = creditCards.reduce((sum, card) => sum + card.balance, 0);
    const utilization = totalLimit > 0 ? (totalBalance / totalLimit) * 100 : 0;

    return {
      totalLimit,
      totalBalance,
      utilization,
      status: utilization < 10 ? 'excellent' : utilization < 30 ? 'good' : utilization < 50 ? 'fair' : 'poor'
    };
  }, [creditCards]);

  // Get credit score range and grade
  const getCreditScoreInfo = (score) => {
    if (score >= 800) return { grade: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' };
    if (score >= 740) return { grade: 'Very Good', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' };
    if (score >= 670) return { grade: 'Good', color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/20' };
    if (score >= 580) return { grade: 'Fair', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' };
    return { grade: 'Poor', color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/20' };
  };

  const scoreInfo = getCreditScoreInfo(creditScore);
  const previousScore = scoreHistory[scoreHistory.length - 2]?.score || creditScore;
  const scoreChange = creditScore - previousScore;

  // Simulate score update
  const updateCreditScore = () => {
    const change = Math.floor(Math.random() * 41) - 20; // -20 to +20
    const newScore = Math.max(300, Math.min(850, creditScore + change));
    setCreditScore(newScore);

    const newEntry = {
      date: new Date(),
      score: newScore
    };
    setScoreHistory(prev => [...prev.slice(-11), newEntry]); // Keep last 12 entries
  };

  const markTipCompleted = (tipId) => {
    setImprovementTips(prev => prev.map(tip =>
      tip.id === tipId ? { ...tip, completed: true } : tip
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <CreditCard className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Credit Monitoring
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your credit score and get personalized improvement tips
          </p>
        </div>

        <button
          onClick={updateCreditScore}
          className="btn-secondary"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Update Score
        </button>
      </div>

      {/* Credit Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Current Credit Score
              </h3>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${scoreInfo.bgColor}`}>
                <Award className={`w-4 h-4 mr-1 ${scoreInfo.color}`} />
                {scoreInfo.grade}
              </div>
            </div>
            <div className="text-right">
              <div className={`text-3xl font-bold ${scoreInfo.color}`}>
                {creditScore}
              </div>
              <div className={`text-sm flex items-center ${
                scoreChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {scoreChange >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                {Math.abs(scoreChange)} pts
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>Score Range</span>
              <span>300 - 850</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  scoreInfo.grade === 'Excellent' ? 'bg-green-500' :
                  scoreInfo.grade === 'Very Good' ? 'bg-blue-500' :
                  scoreInfo.grade === 'Good' ? 'bg-yellow-500' :
                  scoreInfo.grade === 'Fair' ? 'bg-orange-500' : 'bg-red-500'
                }`}
                style={{ width: `${(creditScore / 850) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Poor</span>
              <span>Fair</span>
              <span>Good</span>
              <span>Very Good</span>
              <span>Excellent</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Credit Utilization</p>
              <p className={`text-2xl font-bold ${
                creditUtilization.status === 'excellent' ? 'text-green-600 dark:text-green-400' :
                creditUtilization.status === 'good' ? 'text-blue-600 dark:text-blue-400' :
                creditUtilization.status === 'fair' ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {creditUtilization.utilization.toFixed(1)}%
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            ${creditUtilization.totalBalance.toLocaleString()} of ${creditUtilization.totalLimit.toLocaleString()}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Credit Cards</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {creditCards.length}
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Active accounts
          </div>
        </div>
      </div>

      {/* Credit Factors */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Credit Score Factors
        </h2>

        <div className="space-y-4">
          {Object.entries(creditFactors).map(([factor, data]) => {
            const factorName = factor.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            const statusColor = data.status === 'excellent' ? 'text-green-600' :
                               data.status === 'good' ? 'text-blue-600' :
                               data.status === 'fair' ? 'text-yellow-600' : 'text-red-600';

            return (
              <div key={factor} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {factorName}
                    </h3>
                    <span className={`text-sm font-medium ${statusColor}`}>
                      {data.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            data.status === 'excellent' ? 'bg-green-500' :
                            data.status === 'good' ? 'bg-blue-500' :
                            data.status === 'fair' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${data.score}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-12">
                      {data.score}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {data.weight}% of your score
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Credit Cards */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Credit Cards ({creditCards.length})
        </h2>

        <div className="space-y-4">
          {creditCards.map((card) => {
            const utilization = (card.balance / card.limit) * 100;
            const daysUntilDue = Math.max(0, card.dueDate - new Date().getDate());

            return (
              <div key={card.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {card.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      APR: {card.interestRate}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      ${card.balance.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      of ${card.limit.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Utilization</span>
                    <span className={`font-medium ${
                      utilization < 10 ? 'text-green-600 dark:text-green-400' :
                      utilization < 30 ? 'text-blue-600 dark:text-blue-400' :
                      utilization < 50 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {utilization.toFixed(1)}%
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Due Date</span>
                    <span className={`font-medium ${
                      daysUntilDue <= 3 ? 'text-red-600 dark:text-red-400' :
                      daysUntilDue <= 7 ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-900 dark:text-gray-100'
                    }`}>
                      {daysUntilDue === 0 ? 'Due Today' : `${daysUntilDue} days`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Improvement Tips */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Improvement Tips
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {improvementTips.map((tip) => (
            <div key={tip.id} className={`p-4 border rounded-lg ${
              tip.completed
                ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  {tip.completed ? (
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <Lightbulb className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {tip.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className={`px-2 py-1 rounded ${
                        tip.impact === 'High' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200' :
                        tip.impact === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200' :
                        'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                      }`}>
                        {tip.impact} Impact
                      </span>
                      <span className={`px-2 py-1 rounded ${
                        tip.effort === 'Low' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200' :
                        tip.effort === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200' :
                        'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200'
                      }`}>
                        {tip.effort} Effort
                      </span>
                    </div>

                    {!tip.completed && (
                      <button
                        onClick={() => markTipCompleted(tip.id)}
                        className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Timeframe: {tip.timeframe}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Credit Score History */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Score History
        </h2>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scoreHistory}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) => format(new Date(date), 'MMM yyyy')}
              />
              <YAxis domain={[600, 850]} />
              <Tooltip
                labelFormatter={(date) => format(new Date(date), 'MMM dd, yyyy')}
                formatter={(value) => [value, 'Credit Score']}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#0ea5e9"
                strokeWidth={3}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Credit Education */}
      <div className="card">
        <div className="flex items-center mb-4">
          <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Credit Score Facts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                Payment History (35%)
              </h4>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Your track record of paying bills on time is the most important factor.
              </p>
            </div>

            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-900 dark:text-green-100 mb-1">
                Credit Utilization (30%)
              </h4>
              <p className="text-sm text-green-800 dark:text-green-200">
                Keep balances below 30% of your credit limits for the best scores.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">
                Credit Age (15%)
              </h4>
              <p className="text-sm text-purple-800 dark:text-purple-200">
                Older accounts generally help your score more than newer ones.
              </p>
            </div>

            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-1">
                Credit Mix (10%)
              </h4>
              <p className="text-sm text-orange-800 dark:text-orange-200">
                Having different types of credit (revolving, installment) can help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditMonitoring;
