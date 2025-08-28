import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Lightbulb,
  Target,
  TrendingUp,
  PiggyBank,
  CreditCard,
  Home,
  Car,
  Briefcase,
  Award,
  Play,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
  Lock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const FinancialEducation = () => {
  const { isPremium } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [completedLessons, setCompletedLessons] = useState([
    'budgeting-basics',
    'emergency-fund',
    'compound-interest'
  ]);

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen, color: 'text-gray-600' },
    { id: 'budgeting', name: 'Budgeting', icon: Target, color: 'text-blue-600' },
    { id: 'saving', name: 'Saving & Investing', icon: PiggyBank, color: 'text-green-600' },
    { id: 'debt', name: 'Debt Management', icon: CreditCard, color: 'text-red-600' },
    { id: 'housing', name: 'Housing', icon: Home, color: 'text-purple-600' },
    { id: 'insurance', name: 'Insurance', icon: Briefcase, color: 'text-yellow-600' },
    { id: 'retirement', name: 'Retirement', icon: GraduationCap, color: 'text-indigo-600' },
    { id: 'taxes', name: 'Taxes', icon: TrendingUp, color: 'text-orange-600' }
  ];

  const lessons = [
    {
      id: 'budgeting-basics',
      title: 'Budgeting Basics',
      description: 'Learn the fundamentals of creating and maintaining a personal budget',
      category: 'budgeting',
      difficulty: 'Beginner',
      duration: '10 min',
      icon: Target,
      completed: completedLessons.includes('budgeting-basics'),
      premium: false,
      content: {
        overview: 'A budget is a financial plan that helps you track income and expenses...',
        keyPoints: [
          'Track all income sources',
          'Categorize your expenses',
          'Set spending limits',
          'Review and adjust regularly'
        ],
        tips: [
          'Use the 50/30/20 rule as a starting point',
          'Track expenses for at least one month first',
          'Be realistic about your spending habits',
          'Review your budget weekly'
        ]
      }
    },
    {
      id: 'emergency-fund',
      title: 'Building an Emergency Fund',
      description: 'Why you need an emergency fund and how to build one',
      category: 'saving',
      difficulty: 'Beginner',
      duration: '8 min',
      icon: PiggyBank,
      completed: completedLessons.includes('emergency-fund'),
      premium: false,
      content: {
        overview: 'An emergency fund is money set aside for unexpected expenses...',
        keyPoints: [
          'Aim for 3-6 months of expenses',
          'Keep in high-yield savings account',
          'Build gradually over time',
          'Only use for true emergencies'
        ],
        tips: [
          'Start with small weekly contributions',
          'Automate transfers to savings',
          'Calculate your target amount',
          'Rebuild after using the fund'
        ]
      }
    },
    {
      id: 'compound-interest',
      title: 'Understanding Compound Interest',
      description: 'How compound interest works and why it matters',
      category: 'saving',
      difficulty: 'Intermediate',
      duration: '12 min',
      icon: TrendingUp,
      completed: completedLessons.includes('compound-interest'),
      premium: false,
      content: {
        overview: 'Compound interest is interest earned on both principal and accumulated interest...',
        keyPoints: [
          'Interest on interest concept',
          'Power of consistent investing',
          'Time is your greatest ally',
          'Start early, even with small amounts'
        ],
        tips: [
          'Invest regularly, not perfectly',
          'Take advantage of employer matches',
          'Understand your risk tolerance',
          'Diversify your investments'
        ]
      }
    },
    {
      id: 'credit-score',
      title: 'Improving Your Credit Score',
      description: 'Strategies to build and maintain good credit',
      category: 'debt',
      difficulty: 'Beginner',
      duration: '15 min',
      icon: CreditCard,
      completed: completedLessons.includes('credit-score'),
      premium: true,
      content: {
        overview: 'Your credit score affects loan rates, insurance premiums, and more...',
        keyPoints: [
          'Pay bills on time',
          'Keep credit utilization low',
          'Maintain diverse credit mix',
          'Monitor your credit reports'
        ],
        tips: [
          'Set up automatic payments',
          'Check credit reports regularly',
          'Dispute any errors immediately',
          'Build credit gradually'
        ]
      }
    },
    {
      id: 'home-buying',
      title: 'First-Time Home Buying Guide',
      description: 'Complete guide to purchasing your first home',
      category: 'housing',
      difficulty: 'Advanced',
      duration: '25 min',
      icon: Home,
      completed: completedLessons.includes('home-buying'),
      premium: true,
      content: {
        overview: 'Buying a home is one of the biggest financial decisions you\'ll make...',
        keyPoints: [
          'Determine your budget and pre-approval',
          'Save for down payment and closing costs',
          'Get pre-approved for a mortgage',
          'Work with a real estate agent'
        ],
        tips: [
          'Get pre-approved before house hunting',
          'Factor in all homeownership costs',
          'Consider future needs and lifestyle',
          'Shop around for the best rates'
        ]
      }
    },
    {
      id: 'retirement-planning',
      title: 'Retirement Planning Essentials',
      description: 'Start planning for a secure retirement',
      category: 'retirement',
      difficulty: 'Intermediate',
      duration: '20 min',
      icon: GraduationCap,
      completed: completedLessons.includes('retirement-planning'),
      premium: true,
      content: {
        overview: 'Retirement planning should start as early as possible...',
        keyPoints: [
          'Calculate your retirement needs',
          'Take advantage of employer matches',
          'Diversify your retirement accounts',
          'Plan for healthcare costs'
        ],
        tips: [
          'Start with any amount, even $50/month',
          'Increase contributions as income grows',
          'Understand tax implications',
          'Review and adjust your plan annually'
        ]
      }
    }
  ];

  const filteredLessons = lessons.filter(lesson =>
    selectedCategory === 'all' || lesson.category === selectedCategory
  );

  const learningPaths = [
    {
      id: 'beginner',
      title: 'Beginner\'s Path',
      description: 'Start your financial journey',
      lessons: ['budgeting-basics', 'emergency-fund', 'compound-interest'],
      duration: '30 min',
      difficulty: 'Beginner'
    },
    {
      id: 'intermediate',
      title: 'Wealth Building',
      description: 'Grow your financial knowledge',
      lessons: ['credit-score', 'retirement-planning', 'home-buying'],
      duration: '60 min',
      difficulty: 'Intermediate'
    },
    {
      id: 'advanced',
      title: 'Advanced Strategies',
      description: 'Master advanced financial concepts',
      lessons: ['investment-strategy', 'tax-optimization', 'estate-planning'],
      duration: '90 min',
      difficulty: 'Advanced'
    }
  ];

  const handleCompleteLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'Advanced': return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const completedCount = completedLessons.length;
  const totalLessons = lessons.length;
  const completionRate = (completedCount / totalLessons) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400 mr-2 sm:mr-3" />
            Financial Education
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Learn financial literacy with interactive lessons and expert guidance
          </p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
            Your Learning Progress
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-base sm:text-lg font-semibold text-primary-600 dark:text-primary-400">
                {completedCount}/{totalLessons}
              </p>
            </div>
            <div className="w-20 sm:w-24">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                {completionRate.toFixed(0)}% Complete
              </p>
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className={`p-4 rounded-lg border-2 text-center ${
            completedCount >= 1 ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' : 'border-gray-200 dark:border-gray-700'
          }`}>
            <Award className={`w-8 h-8 mx-auto mb-2 ${completedCount >= 1 ? 'text-yellow-600' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium ${completedCount >= 1 ? 'text-yellow-900 dark:text-yellow-100' : 'text-gray-600'}`}>
              First Steps
            </p>
            <p className="text-xs text-gray-500">Complete 1 lesson</p>
          </div>

          <div className={`p-4 rounded-lg border-2 text-center ${
            completedCount >= 3 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'
          }`}>
            <Star className={`w-8 h-8 mx-auto mb-2 ${completedCount >= 3 ? 'text-blue-600' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium ${completedCount >= 3 ? 'text-blue-900 dark:text-blue-100' : 'text-gray-600'}`}>
              Knowledge Seeker
            </p>
            <p className="text-xs text-gray-500">Complete 3 lessons</p>
          </div>

          <div className={`p-4 rounded-lg border-2 text-center ${
            completedCount >= 5 ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-gray-200 dark:border-gray-700'
          }`}>
            <GraduationCap className={`w-8 h-8 mx-auto mb-2 ${completedCount >= 5 ? 'text-green-600' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium ${completedCount >= 5 ? 'text-green-900 dark:text-green-100' : 'text-gray-600'}`}>
              Financial Scholar
            </p>
            <p className="text-xs text-gray-500">Complete 5 lessons</p>
          </div>

          <div className={`p-4 rounded-lg border-2 text-center ${
            completedCount >= totalLessons ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-gray-200 dark:border-gray-700'
          }`}>
            <Award className={`w-8 h-8 mx-auto mb-2 ${completedCount >= totalLessons ? 'text-purple-600' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium ${completedCount >= totalLessons ? 'text-purple-900 dark:text-purple-100' : 'text-gray-600'}`}>
              Master Learner
            </p>
            <p className="text-xs text-gray-500">Complete all lessons</p>
          </div>
        </div>
      </div>

      {/* Learning Paths */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Learning Paths
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {learningPaths.map((path) => (
            <div key={path.id} className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{path.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                  {path.difficulty}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{path.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">{path.duration}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {path.lessons.filter(id => completedLessons.includes(id)).length}/{path.lessons.length} completed
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Lessons ({filteredLessons.length})
          </h2>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => {
          const Icon = lesson.icon;
          const isLocked = lesson.premium && !isPremium;
          const isCompleted = lesson.completed;

          return (
            <div
              key={lesson.id}
              className={`card relative ${isLocked ? 'opacity-60' : ''} ${isCompleted ? 'ring-2 ring-green-500' : ''}`}
            >
              {/* Lock Overlay for Premium Content */}
              {isLocked && (
                <div className="absolute inset-0 bg-white/80 dark:bg-gray-800/80 flex items-center justify-center z-10 rounded-lg">
                  <div className="text-center">
                    <Lock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Premium Content</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Upgrade to access</p>
                  </div>
                </div>
              )}

              {/* Completion Badge */}
              {isCompleted && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
              )}

              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${isCompleted ? 'bg-green-100 dark:bg-green-900/20' : 'bg-primary-100 dark:bg-primary-900/20'}`}>
                  <Icon className={`w-6 h-6 ${isCompleted ? 'text-green-600' : 'text-primary-600'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {lesson.title}
                    </h3>
                    {lesson.premium && (
                      <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 text-xs rounded">
                        Premium
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {lesson.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className={`px-2 py-1 rounded ${getDifficultyColor(lesson.difficulty)}`}>
                        {lesson.difficulty}
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{lesson.duration}</span>
                      </span>
                    </div>

                    <button
                      onClick={() => !isLocked && handleCompleteLesson(lesson.id)}
                      disabled={isLocked}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                        isCompleted
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                          : isLocked
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                          : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Completed</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>{isLocked ? 'Locked' : 'Start'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Lesson Content Preview */}
              {!isLocked && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="space-y-2">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                        What you'll learn:
                      </h4>
                      <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                        {lesson.content.keyPoints.slice(0, 3).map((point, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-primary-600 rounded-full"></div>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pro Tips Section */}
      <div className="card">
        <div className="flex items-center mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Pro Tips & Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              💰 Emergency Fund Rule
            </h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Aim to save 3-6 months of essential expenses. Start with $1,000 as your first milestone, then build from there.
            </p>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
              📈 Investment Timing
            </h3>
            <p className="text-sm text-green-800 dark:text-green-200">
              Time in the market beats timing the market. Consistent investing over long periods yields better results than trying to predict peaks.
            </p>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
              🏠 Home Buying Strategy
            </h3>
            <p className="text-sm text-purple-800 dark:text-purple-200">
              Your home payment should be no more than 28% of your gross monthly income. Factor in all costs including taxes, insurance, and maintenance.
            </p>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
            <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">
              💳 Credit Utilization
            </h3>
            <p className="text-sm text-orange-800 dark:text-orange-200">
              Keep your credit utilization below 30%. Paying off your credit card balance in full each month is the best practice for building credit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialEducation;
