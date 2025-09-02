import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Leaderboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('weekly')

  const handleBackToHome = () => {
    navigate('/home')
  }

  const handleUserClick = (userName) => {
    // Convert user name to URL-friendly ID
    const userId = userName.toLowerCase().replace(/\s+/g, '-')
    navigate(`/profile/${userId}`)
  }

  // Sample leaderboard data
  const leaderboardData = {
    weekly: [
      { rank: 1, name: 'Alex Chen', score: 2850, streak: 7, avatar: '👨‍💼', change: '+2' },
      { rank: 2, name: 'Sarah Johnson', score: 2720, streak: 5, avatar: '👩‍💼', change: '-1' },
      { rank: 3, name: 'Mike Rodriguez', score: 2680, streak: 6, avatar: '👨‍🎓', change: '+1' },
      { rank: 4, name: 'Emily Davis', score: 2590, streak: 4, avatar: '👩‍🎓', change: '0' },
      { rank: 5, name: 'James Wilson', score: 2540, streak: 8, avatar: '👨‍💻', change: '+3' },
      { rank: 6, name: 'Lisa Thompson', score: 2480, streak: 3, avatar: '👩‍💻', change: '-2' },
      { rank: 7, name: 'Nathan Parker', score: 2420, streak: 5, avatar: '👨‍🔬', change: '+1', isCurrentUser: true },
      { rank: 8, name: 'Rachel Green', score: 2380, streak: 2, avatar: '👩‍🔬', change: '-1' },
      { rank: 9, name: 'David Kim', score: 2340, streak: 4, avatar: '👨‍🏫', change: '0' },
      { rank: 10, name: 'Anna Martinez', score: 2300, streak: 6, avatar: '👩‍🏫', change: '+2' }
    ],
    monthly: [
      { rank: 1, name: 'Sarah Johnson', score: 11250, streak: 23, avatar: '👩‍💼', change: '+1' },
      { rank: 2, name: 'Alex Chen', score: 10980, streak: 21, avatar: '👨‍💼', change: '-1' },
      { rank: 3, name: 'Mike Rodriguez', score: 10750, streak: 19, avatar: '👨‍🎓', change: '0' },
      { rank: 4, name: 'James Wilson', score: 10420, streak: 25, avatar: '👨‍💻', change: '+2' },
      { rank: 5, name: 'Emily Davis', score: 10180, streak: 18, avatar: '👩‍🎓', change: '-1' },
      { rank: 6, name: 'Lisa Thompson', score: 9950, streak: 16, avatar: '👩‍💻', change: '+1' },
      { rank: 7, name: 'Nathan Parker', score: 9720, streak: 20, avatar: '👨‍🔬', change: '0', isCurrentUser: true },
      { rank: 8, name: 'Rachel Green', score: 9580, streak: 14, avatar: '👩‍🔬', change: '-2' },
      { rank: 9, name: 'David Kim', score: 9340, streak: 17, avatar: '👨‍🏫', change: '+1' },
      { rank: 10, name: 'Anna Martinez', score: 9120, streak: 22, avatar: '👩‍🏫', change: '+3' }
    ],
    allTime: [
      { rank: 1, name: 'James Wilson', score: 45680, streak: 89, avatar: '👨‍💻', change: '0' },
      { rank: 2, name: 'Sarah Johnson', score: 43920, streak: 76, avatar: '👩‍💼', change: '+1' },
      { rank: 3, name: 'Alex Chen', score: 42150, streak: 68, avatar: '👨‍💼', change: '-1' },
      { rank: 4, name: 'Emily Davis', score: 39870, streak: 72, avatar: '👩‍🎓', change: '+2' },
      { rank: 5, name: 'Mike Rodriguez', score: 38540, streak: 65, avatar: '👨‍🎓', change: '-1' },
      { rank: 6, name: 'Lisa Thompson', score: 36780, streak: 58, avatar: '👩‍💻', change: '0' },
      { rank: 7, name: 'Nathan Parker', score: 35420, streak: 61, avatar: '👨‍🔬', change: '+1', isCurrentUser: true },
      { rank: 8, name: 'Anna Martinez', score: 34290, streak: 67, avatar: '👩‍🏫', change: '+2' },
      { rank: 9, name: 'Rachel Green', score: 32850, streak: 54, avatar: '👩‍🔬', change: '-2' },
      { rank: 10, name: 'David Kim', score: 31640, streak: 49, avatar: '👨‍🏫', change: '-1' }
    ]
  }

  const currentData = leaderboardData[activeTab]
  const currentUser = currentData.find(user => user.isCurrentUser)

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return `#${rank}`
    }
  }

  const getChangeIcon = (change) => {
    if (change.startsWith('+')) return '↗️'
    if (change.startsWith('-')) return '↘️'
    return '➡️'
  }

  const getChangeColor = (change) => {
    if (change.startsWith('+')) return 'text-green-600'
    if (change.startsWith('-')) return 'text-red-600'
    return 'text-gray-500'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-blue-900">WiseCents</h1>
            <button 
              onClick={handleBackToHome}
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </nav>

      {/* Leaderboard Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">🏆 Leaderboard</h2>
          <p className="text-lg text-gray-600">See how you rank against other financial wizards</p>
        </div>

        {/* Current User Highlight */}
        {currentUser && (
          <div className="bg-blue-900 rounded-lg shadow-xl p-6 mb-8">
            <div className="text-center">
              <div className="text-4xl mb-2">{currentUser.avatar}</div>
              <h3 className="text-xl font-bold text-white mb-2">Your Current Position</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-300">{getRankIcon(currentUser.rank)}</div>
                  <div className="text-blue-200 text-sm">Rank</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-300">{currentUser.score.toLocaleString()}</div>
                  <div className="text-blue-200 text-sm">Points</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-300">{currentUser.streak}</div>
                  <div className="text-blue-200 text-sm">Day Streak</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Time Period Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {[
                { key: 'weekly', label: 'This Week' },
                { key: 'monthly', label: 'This Month' },
                { key: 'allTime', label: 'All Time' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                    activeTab === tab.key
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Leaderboard List */}
          <div className="p-6">
            <div className="space-y-4">
              {currentData.map((user, index) => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 ${
                    user.isCurrentUser
                      ? 'bg-blue-50 border-2 border-blue-200 shadow-md'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className={`text-2xl font-bold min-w-[60px] text-center ${
                      user.rank <= 3 ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {getRankIcon(user.rank)}
                    </div>

                    {/* Avatar and Name */}
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{user.avatar}</div>
                      <div>
                        <button 
                          onClick={() => handleUserClick(user.name)}
                          className={`font-semibold hover:underline text-left ${
                            user.isCurrentUser ? 'text-blue-900 hover:text-blue-700' : 'text-gray-900 hover:text-blue-600'
                          }`}
                        >
                          {user.name}
                          {user.isCurrentUser && (
                            <span className="ml-2 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                              You
                            </span>
                          )}
                        </button>
                        <div className="text-sm text-gray-500">
                          {user.streak} day streak 🔥
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Score and Change */}
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {user.score.toLocaleString()}
                    </div>
                    <div className={`text-sm flex items-center justify-end ${getChangeColor(user.change)}`}>
                      <span className="mr-1">{getChangeIcon(user.change)}</span>
                      {user.change !== '0' ? user.change : 'No change'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Players</h3>
            <div className="text-2xl font-bold text-blue-600">1,247</div>
            <div className="text-sm text-gray-500">Active this week</div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Score</h3>
            <div className="text-2xl font-bold text-blue-600">1,850</div>
            <div className="text-sm text-gray-500">Points per player</div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Longest Streak</h3>
            <div className="text-2xl font-bold text-blue-600">89</div>
            <div className="text-sm text-gray-500">Days in a row</div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🏅 Recent Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl mb-2">🥇</div>
              <div className="text-sm font-medium text-gray-900">First Place</div>
              <div className="text-xs text-gray-500">Weekly leader</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl mb-2">🔥</div>
              <div className="text-sm font-medium text-gray-900">Hot Streak</div>
              <div className="text-xs text-gray-500">7+ days</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">💯</div>
              <div className="text-sm font-medium text-gray-900">Perfect Score</div>
              <div className="text-xs text-gray-500">100% correct</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🎓</div>
              <div className="text-sm font-medium text-gray-900">Scholar</div>
              <div className="text-xs text-gray-500">50+ questions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard