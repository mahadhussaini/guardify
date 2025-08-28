import React, { useState } from 'react';
import {
  BookOpen,
  Play,
  CheckCircle,
  Clock,
  Star,
  Award,
  Target,
  TrendingUp,
  Users,
  Lightbulb,
  Calculator,
  PiggyBank,
  CreditCard,
  Home,
  Briefcase,
  Zap,
  BarChart3,
  ChevronRight,
  Lock,
  Unlock,
  Filter,
  Search,
  Bookmark,
  BookmarkCheck,
  Share,
  Download,
  RefreshCw
} from 'lucide-react';

import { useAuth } from '../contexts/AuthContext';

const Education = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');


  // Learning modules and lessons
  const learningModules = [
    {
      id: 'budgeting-basics',
      title: 'Budgeting Basics',
      description: 'Master the fundamentals of personal budgeting and financial planning.',
      category: 'budgeting',
      difficulty: 'beginner',
      duration: '2 hours',
      lessons: 8,
      icon: Calculator,
      color: '#22c55e',
      isLocked: false,
      progress: 75,
      rating: 4.8,
      enrolledUsers: 1250
    },
    {
      id: 'saving-strategies',
      title: 'Saving Strategies',
      description: 'Learn effective strategies to build wealth and achieve financial goals.',
      category: 'saving',
      difficulty: 'intermediate',
      duration: '3 hours',
      lessons: 12,
      icon: PiggyBank,
      color: '#0ea5e9',
      isLocked: false,
      progress: 30,
      rating: 4.9,
      enrolledUsers: 980
    },
    {
      id: 'debt-management',
      title: 'Debt Management',
      description: 'Strategies to eliminate debt and improve your financial health.',
      category: 'debt',
      difficulty: 'intermediate',
      duration: '2.5 hours',
      lessons: 10,
      icon: CreditCard,
      color: '#ef4444',
      isLocked: false,
      progress: 0,
      rating: 4.7,
      enrolledUsers: 750
    },
    {
      id: 'investment-fundamentals',
      title: 'Investment Fundamentals',
      description: 'Introduction to investing, risk management, and portfolio diversification.',
      category: 'investing',
      difficulty: 'advanced',
      duration: '4 hours',
      lessons: 15,
      icon: TrendingUp,
      color: '#8b5cf6',
      isLocked: !user?.isPremium,
      progress: 0,
      rating: 4.6,
      enrolledUsers: 650
    },
    {
      id: 'real-estate-investing',
      title: 'Real Estate Investing',
      description: 'Learn about real estate investment strategies and property management.',
      category: 'investing',
      difficulty: 'advanced',
      duration: '3.5 hours',
      lessons: 14,
      icon: Home,
      color: '#f59e0b',
      isLocked: !user?.isPremium,
      progress: 0,
      rating: 4.5,
      enrolledUsers: 420
    },
    {
      id: 'tax-planning',
      title: 'Tax Planning & Strategies',
      description: 'Understand tax implications and develop effective tax planning strategies.',
      category: 'taxes',
      difficulty: 'advanced',
      duration: '3 hours',
      lessons: 11,
      icon: Briefcase,
      color: '#ec4899',
      isLocked: !user?.isPremium,
      progress: 0,
      rating: 4.4,
      enrolledUsers: 380
    },
    {
      id: 'retirement-planning',
      title: 'Retirement Planning',
      description: 'Plan for a secure retirement with comprehensive strategies and tools.',
      category: 'retirement',
      difficulty: 'intermediate',
      duration: '4.5 hours',
      lessons: 18,
      icon: Award,
      color: '#06b6d4',
      isLocked: !user?.isPremium,
      progress: 0,
      rating: 4.8,
      enrolledUsers: 890
    },
    {
      id: 'financial-mindset',
      title: 'Financial Mindset & Habits',
      description: 'Develop the right mindset and habits for long-term financial success.',
      category: 'mindset',
      difficulty: 'beginner',
      duration: '2 hours',
      lessons: 9,
      icon: Lightbulb,
      color: '#84cc16',
      isLocked: false,
      progress: 0,
      rating: 4.9,
      enrolledUsers: 1100
    }
  ];

  // Sample user progress data
  const [userProgress, setUserProgress] = useState({
    completedLessons: 15,
    totalLessons: 87,
    currentStreak: 7,
    longestStreak: 14,
    studyTime: 12.5, // hours
    certificates: 2,
    achievements: [
      { id: 'first-lesson', title: 'First Steps', description: 'Completed your first lesson', icon: Star, unlocked: true },
      { id: 'week-streak', title: 'Week Warrior', description: '7-day learning streak', icon: Award, unlocked: true },
      { id: 'budget-master', title: 'Budget Master', description: 'Completed budgeting module', icon: Calculator, unlocked: true },
      { id: 'saving-champion', title: 'Saving Champion', description: 'Completed saving strategies module', icon: PiggyBank, unlocked: false }
    ]
  });

  // Categories for filtering
  const categories = [
    { id: 'all', label: 'All Courses', icon: BookOpen },
    { id: 'budgeting', label: 'Budgeting', icon: Calculator },
    { id: 'saving', label: 'Saving', icon: PiggyBank },
    { id: 'debt', label: 'Debt Management', icon: CreditCard },
    { id: 'investing', label: 'Investing', icon: TrendingUp },
    { id: 'taxes', label: 'Taxes', icon: Briefcase },
    { id: 'retirement', label: 'Retirement', icon: Award },
    { id: 'mindset', label: 'Mindset', icon: Lightbulb }
  ];

  // Calculate learning analytics
  const learningAnalytics = (() => {
    const totalModules = learningModules.length;
    const completedModules = learningModules.filter(m => m.progress === 100).length;
    const inProgressModules = learningModules.filter(m => m.progress > 0 && m.progress < 100).length;
    const overallProgress = learningModules.reduce((sum, m) => sum + m.progress, 0) / totalModules;

    const studyStreak = userProgress.currentStreak;
    const avgRating = learningModules.reduce((sum, m) => sum + m.rating, 0) / totalModules;

    const categoryProgress = categories.slice(1).map(category => {
      const categoryModules = learningModules.filter(m => m.category === category.id);
      const completed = categoryModules.filter(m => m.progress === 100).length;
      const total = categoryModules.length;
      return {
        ...category,
        completed,
        total,
        progress: total > 0 ? (completed / total) * 100 : 0
      };
    });

    return {
      totalModules,
      completedModules,
      inProgressModules,
      overallProgress,
      studyStreak,
      avgRating,
      categoryProgress
    };
  })();

  // Filter modules based on search and category
  const filteredModules = (() => {
    return learningModules.filter(module => {
      const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           module.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || module.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  })();

  const markLessonComplete = () => {
    // Update module progress
    setUserProgress(prev => ({
      ...prev,
      completedLessons: prev.completedLessons + 1
    }));
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200';
      case 'intermediate': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200';
      case 'advanced': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <BookOpen className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Financial Education
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Learn financial literacy with interactive courses and expert guidance
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Learning Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Courses Completed</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {learningAnalytics.completedModules}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            of {learningAnalytics.totalModules} total courses
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overall Progress</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {learningAnalytics.overallProgress.toFixed(0)}%
              </p>
            </div>
            <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${learningAnalytics.overallProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Streak</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {learningAnalytics.studyStreak}
              </p>
            </div>
            <Zap className="w-8 h-8 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            days in a row
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Study Time</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {userProgress.studyTime}h
              </p>
            </div>
            <Clock className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            total learning time
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Courses', icon: BookOpen },
            { id: 'progress', label: 'My Progress', icon: BarChart3 },
            { id: 'achievements', label: 'Achievements', icon: Award },
            { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark }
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
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => {
              const Icon = module.icon;
              return (
                <div key={module.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${module.isLocked ? 'bg-gray-100 dark:bg-gray-700' : 'bg-primary-100 dark:bg-primary-900/20'}`}>
                      {module.isLocked ? (
                        <Lock className="w-6 h-6 text-gray-400" />
                      ) : (
                        <Icon className="w-6 h-6 text-primary-600" />
                      )}
                    </div>

                    {module.isLocked && (
                      <div className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded text-xs font-medium">
                        Premium
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {module.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {module.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">{module.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">{module.lessons} lessons</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                        {module.difficulty}
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{module.rating}</span>
                      </div>
                    </div>

                    {module.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600 dark:text-gray-400">Progress</span>
                          <span className="font-medium text-gray-900 dark:text-gray-100">{module.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => !module.isLocked && setSelectedModule(module)}
                      disabled={module.isLocked}
                      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        module.isLocked
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                          : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {module.isLocked ? 'Upgrade to Unlock' : module.progress > 0 ? 'Continue Learning' : 'Start Course'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Progress Tab */}
      {activeTab === 'progress' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Learning Stats */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Learning Statistics
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Lessons Completed</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {userProgress.completedLessons} / {userProgress.totalLessons}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Current Streak</span>
                  <span className="font-semibold text-orange-600 dark:text-orange-400">
                    {userProgress.currentStreak} days
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Longest Streak</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {userProgress.longestStreak} days
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Study Time</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {userProgress.studyTime} hours
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Certificates Earned</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    {userProgress.certificates}
                  </span>
                </div>
              </div>
            </div>

            {/* Category Progress */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Category Progress
              </h2>
              <div className="space-y-4">
                {learningAnalytics.categoryProgress.map((category) => {
                  const Icon = category.icon;
                  return (
                    <div key={category.id} className="flex items-center space-x-3">
                      <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {category.label}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {category.completed}/{category.total}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${category.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Your Achievements
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {userProgress.achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.unlocked
                        ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800'
                        : 'border-gray-200 bg-gray-50 dark:bg-gray-700 dark:border-gray-600'
                    }`}
                  >
                    <div className="flex flex-col items-center text-center space-y-2">
                      <div className={`p-3 rounded-full ${
                        achievement.unlocked
                          ? 'bg-yellow-100 dark:bg-yellow-900/20'
                          : 'bg-gray-100 dark:bg-gray-700'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          achievement.unlocked
                            ? 'text-yellow-600'
                            : 'text-gray-400'
                        }`} />
                      </div>

                      <h3 className={`font-semibold ${
                        achievement.unlocked
                          ? 'text-gray-900 dark:text-gray-100'
                          : 'text-gray-400'
                      }`}>
                        {achievement.title}
                      </h3>

                      <p className={`text-sm ${
                        achievement.unlocked
                          ? 'text-gray-600 dark:text-gray-400'
                          : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>

                      {!achievement.unlocked && (
                        <div className="text-xs text-gray-400 mt-2">
                          🔒 Locked
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bookmarks Tab */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Bookmarked Content
            </h2>

            <div className="text-center py-12">
              <Bookmark className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No Bookmarks Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Bookmark lessons and courses to access them quickly later.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Module Detail Modal */}
      {selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                  <selectedModule.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                    {selectedModule.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedModule.description}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedModule(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {selectedModule.lessons}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Lessons</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {selectedModule.duration}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {selectedModule.rating}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedModule.enrolledUsers} enrolled
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Course Content
              </h3>

              {/* Sample lessons - in a real app, this would be dynamic */}
              {Array.from({ length: selectedModule.lessons }, (_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                      <Play className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        Lesson {i + 1}: Sample Lesson Title
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Brief description of what this lesson covers
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      15 min
                    </span>
                    <button
                      onClick={() => setSelectedLesson({ module: selectedModule, lesson: i + 1 })}
                      className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Start
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lesson Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Lesson {selectedLesson.lesson}: Sample Lesson Title
              </h2>
              <button
                onClick={() => setSelectedLesson(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Video content would be displayed here
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Lesson Content
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  This is where the lesson content would be displayed. It could include text,
                  images, interactive elements, quizzes, and more.
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    Key Takeaways
                  </h4>
                  <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                    <li>• Important concept or learning point</li>
                    <li>• Another key takeaway from the lesson</li>
                    <li>• Practical tip or actionable insight</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setSelectedLesson(null)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Back to Course
                </button>
                <button
                  onClick={() => {
                    markLessonComplete(selectedLesson.module.id, selectedLesson.lesson);
                    setSelectedLesson(null);
                  }}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg"
                >
                  Mark as Complete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Education;
