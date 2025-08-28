import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Star,
  Target,
  Flame,
  Gift,
  Medal,
  Award,
  TrendingUp,
  Calendar,
  CheckCircle,
  Lock,
  Zap,
  Crown,
  Gem,
  Heart,
  Shield,
  Coins
} from 'lucide-react';
import { format } from 'date-fns';


const Gamification = () => {

  const [userStats] = useState({
    level: 5,
    xp: 2450,
    xpToNext: 3000,
    streak: 7,
    totalAchievements: 12,
    points: 1250,
    lifetimeSavings: 15420
  });

  const [selectedCategory, setSelectedCategory] = useState('all');

  // Achievement definitions
  const achievements = [
    {
      id: 'first-transaction',
      title: 'Getting Started',
      description: 'Add your first transaction',
      icon: Star,
      category: 'basics',
      xpReward: 100,
      pointsReward: 50,
      rarity: 'common',
      unlocked: true,
      unlockedAt: '2024-01-15',
      progress: 100,
      maxProgress: 100
    },
    {
      id: 'budget-master',
      title: 'Budget Master',
      description: 'Create and maintain 5 budgets for a month',
      icon: Target,
      category: 'budgeting',
      xpReward: 250,
      pointsReward: 150,
      rarity: 'uncommon',
      unlocked: true,
      unlockedAt: '2024-02-01',
      progress: 100,
      maxProgress: 100
    },
    {
      id: 'saving-streak',
      title: 'Saving Streak',
      description: 'Maintain a 30-day saving streak',
      icon: Flame,
      category: 'savings',
      xpReward: 500,
      pointsReward: 300,
      rarity: 'rare',
      unlocked: false,
      unlockedAt: null,
      progress: 22,
      maxProgress: 30
    },
    {
      id: 'millionaire-mindset',
      title: 'Millionaire Mindset',
      description: 'Save $10,000 in total',
      icon: Crown,
      category: 'savings',
      xpReward: 1000,
      pointsReward: 750,
      rarity: 'epic',
      unlocked: false,
      unlockedAt: null,
      progress: 15420,
      maxProgress: 10000
    },
    {
      id: 'debt-free',
      title: 'Debt Free',
      description: 'Pay off all credit card debt',
      icon: Shield,
      category: 'debt',
      xpReward: 750,
      pointsReward: 500,
      rarity: 'epic',
      unlocked: false,
      unlockedAt: null,
      progress: 0,
      maxProgress: 5000
    },
    {
      id: 'investment-pioneer',
      title: 'Investment Pioneer',
      description: 'Start your investment portfolio',
      icon: TrendingUp,
      category: 'investing',
      xpReward: 300,
      pointsReward: 200,
      rarity: 'uncommon',
      unlocked: false,
      unlockedAt: null,
      progress: 0,
      maxProgress: 1
    },
    {
      id: 'financial-guru',
      title: 'Financial Guru',
      description: 'Complete 20 educational lessons',
      icon: Award,
      category: 'education',
      xpReward: 600,
      pointsReward: 400,
      rarity: 'rare',
      unlocked: false,
      unlockedAt: null,
      progress: 8,
      maxProgress: 20
    },
    {
      id: 'consistency-king',
      title: 'Consistency King',
      description: 'Log transactions for 100 consecutive days',
      icon: Calendar,
      category: 'consistency',
      xpReward: 800,
      pointsReward: 600,
      rarity: 'epic',
      unlocked: false,
      unlockedAt: null,
      progress: 45,
      maxProgress: 100
    }
  ];

  // Calculate user level and progress
  const levelInfo = useMemo(() => {
    const xpForLevel = (level) => level * 500; // Simple XP calculation
    const currentLevelXP = xpForLevel(userStats.level);
    const nextLevelXP = xpForLevel(userStats.level + 1);
    const progressToNext = ((userStats.xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

    return {
      currentLevel: userStats.level,
      currentLevelXP,
      nextLevelXP,
      progressToNext: Math.min(progressToNext, 100),
      totalXP: userStats.xp
    };
  }, [userStats]);

  // Daily challenges
  const dailyChallenges = [
    {
      id: 'log-transaction',
      title: 'Log a Transaction',
      description: 'Add at least one transaction today',
      xpReward: 25,
      pointsReward: 10,
      completed: true,
      type: 'daily'
    },
    {
      id: 'check-budget',
      title: 'Budget Check',
      description: 'Review your budget progress',
      xpReward: 15,
      pointsReward: 5,
      completed: false,
      type: 'daily'
    },
    {
      id: 'read-tip',
      title: 'Learn Something New',
      description: 'Read a financial tip or article',
      xpReward: 20,
      pointsReward: 8,
      completed: false,
      type: 'daily'
    }
  ];

  // Weekly challenges
  const weeklyChallenges = [
    {
      id: 'save-money',
      title: 'Money Saver',
      description: 'Save $50 this week',
      xpReward: 100,
      pointsReward: 50,
      completed: false,
      progress: 35,
      maxProgress: 50,
      type: 'weekly'
    },
    {
      id: 'budget-adherence',
      title: 'Budget Adherent',
      description: 'Stay within budget for 5 days',
      xpReward: 150,
      pointsReward: 75,
      completed: false,
      progress: 3,
      maxProgress: 5,
      type: 'weekly'
    }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
      case 'uncommon': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'rare': return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'epic': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'legendary': return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'basics': return Star;
      case 'budgeting': return Target;
      case 'savings': return Coins;
      case 'debt': return Shield;
      case 'investing': return TrendingUp;
      case 'education': return Award;
      case 'consistency': return Calendar;
      default: return Trophy;
    }
  };

  const filteredAchievements = achievements.filter(achievement =>
    selectedCategory === 'all' || achievement.category === selectedCategory
  );

  const categories = ['all', ...Array.from(new Set(achievements.map(a => a.category)))];

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const totalAchievements = achievements.length;
  const completionRate = (unlockedAchievements.length / totalAchievements) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Trophy className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Achievements & Rewards
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Level up your financial fitness with achievements and challenges
          </p>
        </div>
      </div>

      {/* User Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="card col-span-2">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">{userStats.level}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Level {userStats.level}
              </h3>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${levelInfo.progressToNext}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {userStats.xp - levelInfo.currentLevelXP} / {levelInfo.nextLevelXP - levelInfo.currentLevelXP} XP to next level
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Streak</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {userStats.streak}
              </p>
            </div>
            <Flame className="w-8 h-8 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Days active
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Achievements</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {userStats.totalAchievements}
              </p>
            </div>
            <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {completionRate.toFixed(1)}% complete
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Points</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {userStats.points.toLocaleString()}
              </p>
            </div>
            <Gem className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Reward points
          </div>
        </div>
      </div>

      {/* Daily Challenges */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
          Daily Challenges
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyChallenges.map((challenge) => (
            <div key={challenge.id} className={`p-4 border rounded-lg ${
              challenge.completed
                ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {challenge.title}
                </h3>
                {challenge.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600"></div>
                )}
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {challenge.description}
              </p>

              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-600 dark:text-primary-400 font-medium">
                  +{challenge.xpReward} XP
                </span>
                <span className="text-green-600 dark:text-green-400 font-medium">
                  +{challenge.pointsReward} pts
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Challenges */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Target className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
          Weekly Challenges
        </h2>

        <div className="space-y-4">
          {weeklyChallenges.map((challenge) => (
            <div key={challenge.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {challenge.description}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                    {challenge.progress} / {challenge.maxProgress}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {((challenge.progress / challenge.maxProgress) * 100).toFixed(0)}% complete
                  </div>
                </div>
              </div>

              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(challenge.progress / challenge.maxProgress) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-3 text-sm">
                <span className="text-primary-600 dark:text-primary-400 font-medium">
                  +{challenge.xpReward} XP
                </span>
                <span className="text-green-600 dark:text-green-400 font-medium">
                  +{challenge.pointsReward} pts
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Achievements ({unlockedAchievements.length}/{totalAchievements})
          </h2>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAchievements.map((achievement) => {
            const Icon = achievement.icon;
            const CategoryIcon = getCategoryIcon(achievement.category);
            const isUnlocked = achievement.unlocked;
            const progress = (achievement.progress / achievement.maxProgress) * 100;

            return (
              <div
                key={achievement.id}
                className={`p-4 border rounded-lg transition-all ${
                  isUnlocked
                    ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-3 rounded-lg ${
                    isUnlocked
                      ? 'bg-green-100 dark:bg-green-900/20'
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {isUnlocked ? (
                      <Icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                    ) : (
                      <Lock className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        {achievement.title}
                      </h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                        {achievement.rarity}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {achievement.description}
                    </p>

                    {!isUnlocked && achievement.maxProgress > 1 && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress} / {achievement.maxProgress}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                          <div
                            className="bg-primary-600 h-1 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <span className="text-primary-600 dark:text-primary-400 font-medium">
                          +{achievement.xpReward} XP
                        </span>
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          +{achievement.pointsReward} pts
                        </span>
                      </div>

                      <div className="flex items-center space-x-1">
                        <CategoryIcon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                          {achievement.category}
                        </span>
                      </div>
                    </div>

                    {isUnlocked && achievement.unlockedAt && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        Unlocked {format(new Date(achievement.unlockedAt), 'MMM dd, yyyy')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Medal className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-2" />
          Leaderboard
        </h2>

        <div className="space-y-3">
          {[
            { rank: 1, name: 'You', level: 5, points: 1250, isCurrentUser: true },
            { rank: 2, name: 'Sarah M.', level: 4, points: 980 },
            { rank: 3, name: 'Mike R.', level: 4, points: 875 },
            { rank: 4, name: 'Emma L.', level: 3, points: 720 },
            { rank: 5, name: 'David K.', level: 3, points: 650 }
          ].map((user) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded-lg ${
                user.isCurrentUser
                  ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800'
                  : 'bg-gray-50 dark:bg-gray-800/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  user.rank === 1 ? 'bg-yellow-500 text-white' :
                  user.rank === 2 ? 'bg-gray-400 text-white' :
                  user.rank === 3 ? 'bg-orange-500 text-white' :
                  'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {user.rank}
                </div>
                <div>
                  <p className={`font-semibold ${user.isCurrentUser ? 'text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-gray-100'}`}>
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Level {user.level}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {user.points.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  points
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium">
            View Full Leaderboard →
          </button>
        </div>
      </div>

      {/* Rewards Store Preview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Gift className="w-6 h-6 text-pink-600 dark:text-pink-400 mr-2" />
          Rewards Store
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: 'premium-month',
              name: '1 Month Premium',
              description: 'Unlock all premium features',
              cost: 500,
              icon: Crown,
              color: 'text-yellow-600'
            },
            {
              id: 'cashback',
              name: '$10 Cashback',
              description: 'Get $10 back on your next purchase',
              cost: 750,
              icon: Coins,
              color: 'text-green-600'
            },
            {
              id: 'exclusive-badge',
              name: 'Exclusive Badge',
              description: 'Show off your achievement',
              cost: 300,
              icon: Medal,
              color: 'text-purple-600'
            }
          ].map((reward) => {
            const Icon = reward.icon;
            const canAfford = userStats.points >= reward.cost;

            return (
              <div key={reward.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <Icon className={`w-6 h-6 ${reward.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {reward.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {reward.cost} points
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {reward.description}
                </p>

                <button
                  disabled={!canAfford}
                  className={`w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    canAfford
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {canAfford ? 'Redeem' : 'Not enough points'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-center">
          <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium">
            View All Rewards →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Gamification;
