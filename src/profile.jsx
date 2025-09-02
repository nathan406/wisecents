import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Profile() {
  const navigate = useNavigate()
  const { userId } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  // Sample user data - in real app this would come from API based on userId
  const users = {
    'nathan-parker': {
      name: 'Nathan Parker',
      avatar: '👨‍🔬',
      title: 'Financial Analyst',
      joinDate: 'March 2024',
      location: 'San Francisco, CA',
      bio: 'Passionate about personal finance and helping others make smart financial decisions. Love analyzing market trends and sharing investment insights.',
      stats: {
        totalScore: 35420,
        currentStreak: 61,
        longestStreak: 89,
        questionsAnswered: 247,
        correctAnswers: 189,
        accuracy: 76.5,
        weeklyRank: 7,
        monthlyRank: 7,
        allTimeRank: 7,
        badgesEarned: 12
      },
      recentActivity: [
        { date: '2024-01-15', action: 'Completed daily scenario', points: 150, correct: true },
        { date: '2024-01-14', action: 'Achieved 60-day streak', points: 500, badge: '🔥' },
        { date: '2024-01-14', action: 'Completed daily scenario', points: 120, correct: true },
        { date: '2024-01-13', action: 'Completed daily scenario', points: 100, correct: false },
        { date: '2024-01-12', action: 'Completed daily scenario', points: 180, correct: true }
      ],
      badges: [
        { name: 'Hot Streak', icon: '🔥', description: '60+ day streak', earned: '2024-01-14' },
        { name: 'Scholar', icon: '🎓', description: '200+ questions answered', earned: '2024-01-10' },
        { name: 'Accuracy Expert', icon: '🎯', description: '75%+ accuracy rate', earned: '2024-01-08' },
        { name: 'Early Bird', icon: '🌅', description: 'Answer before 8 AM', earned: '2024-01-05' },
        { name: 'Night Owl', icon: '🦉', description: 'Answer after 10 PM', earned: '2024-01-03' },
        { name: 'Perfect Week', icon: '💯', description: '7 correct answers in a row', earned: '2024-01-01' }
      ],
      isCurrentUser: true
    },
    'alex-chen': {
      name: 'Alex Chen',
      avatar: '👨‍💼',
      title: 'Investment Banker',
      joinDate: 'January 2024',
      location: 'New York, NY',
      bio: 'Investment banking professional with 8 years of experience. Specializing in corporate finance and market analysis.',
      stats: {
        totalScore: 42150,
        currentStreak: 68,
        longestStreak: 95,
        questionsAnswered: 312,
        correctAnswers: 267,
        accuracy: 85.6,
        weeklyRank: 1,
        monthlyRank: 2,
        allTimeRank: 3,
        badgesEarned: 18
      },
      recentActivity: [
        { date: '2024-01-15', action: 'Completed daily scenario', points: 200, correct: true },
        { date: '2024-01-14', action: 'Completed daily scenario', points: 180, correct: true },
        { date: '2024-01-13', action: 'Completed daily scenario', points: 200, correct: true },
        { date: '2024-01-12', action: 'Achieved top weekly rank', points: 1000, badge: '🥇' },
        { date: '2024-01-12', action: 'Completed daily scenario', points: 190, correct: true }
      ],
      badges: [
        { name: 'Weekly Champion', icon: '🥇', description: 'Top weekly rank', earned: '2024-01-12' },
        { name: 'Perfectionist', icon: '💎', description: '90%+ accuracy rate', earned: '2024-01-10' },
        { name: 'Marathon Runner', icon: '🏃', description: '90+ day streak', earned: '2024-01-08' },
        { name: 'Scholar', icon: '🎓', description: '300+ questions answered', earned: '2024-01-05' },
        { name: 'Speed Demon', icon: '⚡', description: 'Answer in under 3 seconds', earned: '2024-01-03' },
        { name: 'Consistency King', icon: '👑', description: '30 days without missing', earned: '2024-01-01' }
      ],
      isCurrentUser: false
    },
    'sarah-johnson': {
      name: 'Sarah Johnson',
      avatar: '👩‍💼',
      title: 'Financial Advisor',
      joinDate: 'December 2023',
      location: 'Chicago, IL',
      bio: 'Certified Financial Planner with 10+ years helping families achieve their financial goals. Passionate about financial literacy and retirement planning.',
      stats: {
        totalScore: 43920,
        currentStreak: 76,
        longestStreak: 89,
        questionsAnswered: 298,
        correctAnswers: 251,
        accuracy: 84.2,
        weeklyRank: 2,
        monthlyRank: 1,
        allTimeRank: 2,
        badgesEarned: 16
      },
      recentActivity: [
        { date: '2024-01-15', action: 'Completed daily scenario', points: 180, correct: true },
        { date: '2024-01-14', action: 'Completed daily scenario', points: 160, correct: true },
        { date: '2024-01-13', action: 'Achieved monthly top rank', points: 1500, badge: '👑' },
        { date: '2024-01-13', action: 'Completed daily scenario', points: 200, correct: true },
        { date: '2024-01-12', action: 'Completed daily scenario', points: 170, correct: true }
      ],
      badges: [
        { name: 'Monthly Champion', icon: '👑', description: 'Top monthly rank', earned: '2024-01-13' },
        { name: 'Perfectionist', icon: '💎', description: '85%+ accuracy rate', earned: '2024-01-10' },
        { name: 'Consistency Queen', icon: '👸', description: '75+ day streak', earned: '2024-01-08' },
        { name: 'Scholar', icon: '🎓', description: '250+ questions answered', earned: '2024-01-05' },
        { name: 'Early Bird', icon: '🌅', description: 'Answer before 8 AM', earned: '2024-01-03' },
        { name: 'Mentor', icon: '🧑‍🏫', description: 'Help others learn', earned: '2024-01-01' }
      ],
      isCurrentUser: false
    },
    'james-wilson': {
      name: 'James Wilson',
      avatar: '👨‍💻',
      title: 'Fintech Developer',
      joinDate: 'November 2023',
      location: 'Austin, TX',
      bio: 'Software engineer specializing in financial technology. Building the future of personal finance through innovative apps and platforms.',
      stats: {
        totalScore: 45680,
        currentStreak: 89,
        longestStreak: 89,
        questionsAnswered: 356,
        correctAnswers: 312,
        accuracy: 87.6,
        weeklyRank: 5,
        monthlyRank: 4,
        allTimeRank: 1,
        badgesEarned: 22
      },
      recentActivity: [
        { date: '2024-01-15', action: 'Completed daily scenario', points: 200, correct: true },
        { date: '2024-01-14', action: 'Completed daily scenario', points: 190, correct: true },
        { date: '2024-01-13', action: 'Completed daily scenario', points: 200, correct: true },
        { date: '2024-01-12', action: 'Achieved 89-day streak record', points: 2000, badge: '🏆' },
        { date: '2024-01-12', action: 'Completed daily scenario', points: 180, correct: true }
      ],
      badges: [
        { name: 'All-Time Champion', icon: '🏆', description: 'Highest all-time score', earned: '2024-01-12' },
        { name: 'Streak Master', icon: '🔥', description: '89+ day streak', earned: '2024-01-12' },
        { name: 'Tech Wizard', icon: '🧙‍♂️', description: 'Fintech expertise', earned: '2024-01-10' },
        { name: 'Perfectionist', icon: '💎', description: '87%+ accuracy rate', earned: '2024-01-08' },
        { name: 'Scholar', icon: '🎓', description: '350+ questions answered', earned: '2024-01-05' },
        { name: 'Innovation Leader', icon: '💡', description: 'Creative solutions', earned: '2024-01-01' }
      ],
      isCurrentUser: false
    }
  }

  // Get current user data (default to Nathan if no userId or user not found)
  const currentUser = users[userId] || users['nathan-parker']

  const handleBackToHome = () => {
    navigate('/home')
  }

  const handleBackToLeaderboard = () => {
    navigate('/leaderboard')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 80) return 'text-green-600'
    if (accuracy >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getAccuracyBg = (accuracy) => {
    if (accuracy >= 80) return 'bg-green-100'
    if (accuracy >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-blue-900">WiseCents</h1>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleBackToLeaderboard}
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Leaderboard
              </button>
              <button 
                onClick={handleBackToHome}
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <div className="bg-blue-900 rounded-lg shadow-xl p-8 mb-8 border border-blue-800">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="text-8xl">{currentUser.avatar}</div>
            
            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <h1 className="text-3xl font-bold text-white">{currentUser.name}</h1>
                {currentUser.isCurrentUser && (
                  <span className="bg-blue-600 text-white text-sm px-2 py-1 rounded-full">You</span>
                )}
              </div>
              <p className="text-lg text-blue-300 font-medium mb-2">{currentUser.title}</p>
              <div className="text-blue-200 space-y-1">
                <p>📍 {currentUser.location}</p>
                <p>📅 Joined {currentUser.joinDate}</p>
              </div>
              <p className="text-blue-100 mt-4 max-w-2xl">{currentUser.bio}</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-blue-800 rounded-lg p-4 border border-blue-700">
                <div className="text-2xl font-bold text-white">{currentUser.stats.totalScore.toLocaleString()}</div>
                <div className="text-sm text-blue-200">Total Points</div>
              </div>
              <div className="bg-emerald-600 rounded-lg p-4 border border-emerald-500">
                <div className="text-2xl font-bold text-white">{currentUser.stats.currentStreak}</div>
                <div className="text-sm text-emerald-200">Current Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {[
                { key: 'overview', label: 'Overview', icon: '📊' },
                { key: 'activity', label: 'Recent Activity', icon: '📈' },
                { key: 'badges', label: 'Badges', icon: '🏅' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 flex items-center justify-center space-x-2 ${
                    activeTab === tab.key
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{currentUser.stats.questionsAnswered}</div>
                    <div className="text-sm text-gray-600">Questions Answered</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{currentUser.stats.correctAnswers}</div>
                    <div className="text-sm text-gray-600">Correct Answers</div>
                  </div>
                  <div className={`text-center p-4 rounded-lg ${getAccuracyBg(currentUser.stats.accuracy)}`}>
                    <div className={`text-2xl font-bold ${getAccuracyColor(currentUser.stats.accuracy)}`}>
                      {currentUser.stats.accuracy}%
                    </div>
                    <div className="text-sm text-gray-600">Accuracy Rate</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{currentUser.stats.longestStreak}</div>
                    <div className="text-sm text-gray-600">Longest Streak</div>
                  </div>
                </div>

                {/* Rankings */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">🏆 Current Rankings</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-yellow-600">#{currentUser.stats.weeklyRank}</div>
                      <div className="text-sm text-gray-600">This Week</div>
                    </div>
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600">#{currentUser.stats.monthlyRank}</div>
                      <div className="text-sm text-gray-600">This Month</div>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">#{currentUser.stats.allTimeRank}</div>
                      <div className="text-sm text-gray-600">All Time</div>
                    </div>
                  </div>
                </div>

                {/* Progress Chart Placeholder */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 Progress Over Time</h3>
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <div className="text-4xl mb-4">📊</div>
                    <p className="text-gray-600">Progress chart visualization would go here</p>
                    <p className="text-sm text-gray-500 mt-2">Showing score progression over the last 30 days</p>
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 Recent Activity</h3>
                <div className="space-y-4">
                  {currentUser.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-2xl">
                          {activity.badge || (activity.correct ? '✅' : '❌')}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{activity.action}</div>
                          <div className="text-sm text-gray-500">{formatDate(activity.date)}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-blue-600">+{activity.points} pts</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Badges Tab */}
            {activeTab === 'badges' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">🏅 Earned Badges ({currentUser.stats.badgesEarned})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {currentUser.badges.map((badge, index) => (
                    <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 text-center">
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <h4 className="font-semibold text-gray-900 mb-1">{badge.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{badge.description}</p>
                      <p className="text-xs text-gray-500">Earned {formatDate(badge.earned)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile