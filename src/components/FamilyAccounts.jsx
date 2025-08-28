import React, { useState, useMemo } from 'react';
import {
  Users,
  UserPlus,
  Share,
  Crown,
  Settings,
  DollarSign,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  X,
  Mail,
  Shield,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const FamilyAccounts = () => {
  const { user, isPro } = useAuth();

  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  const [sharedBudgets, setSharedBudgets] = useState([
    {
      id: '1',
      name: 'Family Groceries',
      description: 'Shared grocery budget for the household',
      budget: 800,
      spent: 345,
      members: ['user1', 'user2'],
      createdBy: 'user1',
      category: 'Groceries',
      isShared: true
    },
    {
      id: '2',
      name: 'Kids Activities',
      description: 'Sports, lessons, and activities for children',
      budget: 300,
      spent: 125,
      members: ['user1', 'user3'],
      createdBy: 'user1',
      category: 'Education',
      isShared: true
    }
  ]);

  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 'user1',
      name: user?.name || 'You',
      email: user?.email || 'your.email@example.com',
      role: 'owner',
      avatar: null,
      joinedDate: user?.createdAt || new Date().toISOString(),
      totalSpent: 1250,
      contribution: 65
    },
    {
      id: 'user2',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'member',
      avatar: null,
      joinedDate: '2024-01-15',
      totalSpent: 450,
      contribution: 25
    },
    {
      id: 'user3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'member',
      avatar: null,
      joinedDate: '2024-01-20',
      totalSpent: 280,
      contribution: 10
    }
  ]);

  // Mock pending invites
  const [pendingInvites, setPendingInvites] = useState([
    {
      id: '1',
      email: 'jane@example.com',
      role: 'member',
      invitedAt: '2024-01-25',
      status: 'pending'
    }
  ]);

  const handleSendInvite = () => {
    if (!inviteEmail.trim()) return;

    const newInvite = {
      id: Date.now().toString(),
      email: inviteEmail,
      role: inviteRole,
      invitedAt: new Date().toISOString(),
      status: 'pending'
    };

    setPendingInvites(prev => [...prev, newInvite]);
    setInviteEmail('');
    setInviteRole('member');
    setShowInviteForm(false);
  };

  const handleCancelInvite = (inviteId) => {
    setPendingInvites(prev => prev.filter(invite => invite.id !== inviteId));
  };

  const handleRemoveMember = (memberId) => {
    if (window.confirm('Are you sure you want to remove this family member?')) {
      setFamilyMembers(prev => prev.filter(member => member.id !== memberId));
    }
  };

  const handleCreateSharedBudget = () => {
    const newBudget = {
      id: Date.now().toString(),
      name: 'New Shared Budget',
      description: 'Collaborative budget for family expenses',
      budget: 500,
      spent: 0,
      members: familyMembers.map(m => m.id),
      createdBy: 'user1',
      category: 'General',
      isShared: true
    };

    setSharedBudgets(prev => [...prev, newBudget]);
  };

  const familyAnalytics = useMemo(() => {
    const totalMembers = familyMembers.length;
    const activeMembers = familyMembers.filter(m => m.role !== 'pending').length;
    const totalFamilySpending = familyMembers.reduce((sum, member) => sum + member.totalSpent, 0);
    const avgSpendingPerMember = totalFamilySpending / activeMembers;
    const totalSharedBudgets = sharedBudgets.length;
    const totalSharedBudget = sharedBudgets.reduce((sum, budget) => sum + budget.budget, 0);
    const totalSharedSpent = sharedBudgets.reduce((sum, budget) => sum + budget.spent, 0);

    return {
      totalMembers,
      activeMembers,
      totalFamilySpending,
      avgSpendingPerMember,
      totalSharedBudgets,
      totalSharedBudget,
      totalSharedSpent,
      sharedBudgetUtilization: totalSharedBudget > 0 ? (totalSharedSpent / totalSharedBudget) * 100 : 0
    };
  }, [familyMembers, sharedBudgets]);

  if (!isPro) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Pro Feature
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Family account sharing and collaborative budgeting is available with a Pro subscription.
          </p>
          <button
            onClick={() => window.location.hash = '#/pricing'}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Upgrade to Pro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Users className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Family Accounts
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Collaborate on budgets and manage family finances together
          </p>
        </div>

        <button
          onClick={() => setShowInviteForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <UserPlus className="w-5 h-5" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Family Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Family Members</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {familyAnalytics.activeMembers}
              </p>
            </div>
            <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Family Spending</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${familyAnalytics.totalFamilySpending.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Shared Budgets</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {familyAnalytics.totalSharedBudgets}
              </p>
            </div>
            <Target className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg per Member</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${familyAnalytics.avgSpendingPerMember.toFixed(0)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* Invite Member Modal */}
      {showInviteForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Invite Family Member
                </h2>
                <button
                  onClick={() => setShowInviteForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className="input-field pl-12"
                      placeholder="family@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="input-field"
                  >
                    <option value="member">Member</option>
                    <option value="viewer">Viewer Only</option>
                  </select>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowInviteForm(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendInvite}
                    className="btn-primary flex-1"
                  >
                    Send Invite
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Family Members */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Family Members ({familyAnalytics.activeMembers})
          </h2>
          <button
            onClick={() => setShowInviteForm(true)}
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
          >
            + Add Member
          </button>
        </div>

        <div className="space-y-4">
          {familyMembers.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>

                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {member.name}
                    </h3>
                    {member.role === 'owner' && (
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 text-xs rounded">
                        Owner
                      </span>
                    )}
                    {member.id === 'user1' && (
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 text-xs rounded">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {member.email} • Joined {new Date(member.joinedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    ${member.totalSpent.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {member.contribution}% of total
                  </p>
                </div>

                {member.role !== 'owner' && member.id !== 'user1' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleRemoveMember(member.id)}
                      className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      title="Remove member"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Invites */}
      {pendingInvites.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Pending Invites
          </h2>

          <div className="space-y-3">
            {pendingInvites.map((invite) => (
              <div key={invite.id} className="flex items-center justify-between p-4 border border-yellow-200 dark:border-yellow-800 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {invite.email}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Invited as {invite.role} • {new Date(invite.invitedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleCancelInvite(invite.id)}
                  className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300 text-sm font-medium"
                >
                  Cancel
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shared Budgets */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Shared Budgets ({familyAnalytics.totalSharedBudgets})
          </h2>
          <button
            onClick={handleCreateSharedBudget}
            className="btn-primary"
          >
            Create Shared Budget
          </button>
        </div>

        {sharedBudgets.length === 0 ? (
          <div className="text-center py-12">
            <Share className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No shared budgets yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Create collaborative budgets that family members can contribute to and track together.
            </p>
            <button
              onClick={handleCreateSharedBudget}
              className="btn-primary"
            >
              Create Your First Shared Budget
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {sharedBudgets.map((budget) => {
              const progress = (budget.spent / budget.budget) * 100;
              const remaining = budget.budget - budget.spent;
              const status = progress > 100 ? 'over' : progress > 80 ? 'warning' : 'good';

              return (
                <div key={budget.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        {budget.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {budget.description} • {budget.members.length} members
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        ${budget.spent.toLocaleString()} / ${budget.budget.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {remaining >= 0 ? `$${remaining.toLocaleString()} remaining` : `$${Math.abs(remaining).toLocaleString()} over budget`}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Progress</span>
                      <span className={`font-medium ${
                        status === 'over' ? 'text-red-600 dark:text-red-400' :
                        status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {progress.toFixed(1)}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          status === 'over' ? 'bg-red-500' :
                          status === 'warning' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Shared with {budget.members.length} family members
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium">
                        View Details
                      </button>
                      <button className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Family Spending Insights */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Family Spending Insights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Spending by Member
            </h3>
            <div className="space-y-3">
              {familyMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-xs">
                        {member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {member.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      ${member.totalSpent.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {member.contribution}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Shared Budget Performance
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Shared Budget</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  ${familyAnalytics.totalSharedBudget.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Spent</span>
                <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                  ${familyAnalytics.totalSharedSpent.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Utilization</span>
                <span className={`text-sm font-semibold ${
                  familyAnalytics.sharedBudgetUtilization > 90 ? 'text-red-600 dark:text-red-400' :
                  familyAnalytics.sharedBudgetUtilization > 75 ? 'text-yellow-600 dark:text-yellow-400' :
                  'text-green-600 dark:text-green-400'
                }`}>
                  {familyAnalytics.sharedBudgetUtilization.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamilyAccounts;
