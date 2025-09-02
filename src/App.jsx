import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function App() {
  const navigate = useNavigate()
  const [selectedOption, setSelectedOption] = useState('')

  const handleLogout = () => {
    navigate('/')
  }

  const handleOptionSelect = (option) => {
    setSelectedOption(option)
    if (option === 'leaderboard') {
      navigate('/leaderboard')
    } else if (option === 'scenario') {
      navigate('/question')
    }
  }

  const financialQuotes = [
    {
      quote: "The stock market is filled with individuals who know the price of everything, but the value of nothing.",
      author: "Philip Fisher"
    },
    {
      quote: "It's not how much money you make, but how much money you keep, how hard it works for you, and how many generations you keep it for.",
      author: "Robert Kiyosaki"
    },
    {
      quote: "An investment in knowledge pays the best interest.",
      author: "Benjamin Franklin"
    }
  ]

  const [currentQuote] = useState(financialQuotes[Math.floor(Math.random() * financialQuotes.length)])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-900">WiseCents</h1>
            </div>
            
            {/* User Section */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Welcome, </span>
              <button 
                onClick={() => navigate('/profile')}
                className="text-blue-600 hover:text-blue-500 font-medium underline"
              >
                Nathan
              </button>
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Financial Quote Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quote of the Day</h2>
            <blockquote className="text-lg text-gray-700 italic mb-4 max-w-3xl mx-auto">
              "{currentQuote.quote}"
            </blockquote>
            <p className="text-blue-600 font-semibold">— {currentQuote.author}</p>
          </div>
        </div>

        {/* Poll-themed Options Card */}
        <div className="bg-blue-900 rounded-lg shadow-xl p-8">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            What would you like to do today?
          </h3>

          <div className="space-y-4">
            {/* Leaderboard Option */}
            <div className="poll-option">
              <button 
                onClick={() => handleOptionSelect('leaderboard')}
                className={`w-full flex items-center justify-between px-6 py-4 border-2 border-blue-700 rounded-lg transition-all duration-200 group ${
                  selectedOption === 'leaderboard' 
                    ? 'bg-blue-600 border-blue-500' 
                    : 'bg-blue-800 hover:bg-blue-700'
                }`}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-semibold text-lg group-hover:text-blue-100">
                      Check Leaderboard
                    </h4>
                    <p className="text-blue-200 text-sm">
                      See how you rank against other financial wizards
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 border-2 border-blue-400 rounded-full transition-all duration-200 ${
                  selectedOption === 'leaderboard' ? 'bg-blue-400' : 'group-hover:bg-blue-400'
                }`}></div>
              </button>
            </div>

            {/* Today's Scenario Option */}
            <div className="poll-option">
              <button 
                onClick={() => handleOptionSelect('scenario')}
                className={`w-full flex items-center justify-between px-6 py-4 border-2 border-blue-700 rounded-lg transition-all duration-200 group ${
                  selectedOption === 'scenario' 
                    ? 'bg-blue-600 border-blue-500' 
                    : 'bg-blue-800 hover:bg-blue-700'
                }`}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-semibold text-lg group-hover:text-blue-100">
                      Solve Today's Financial Scenario
                    </h4>
                    <p className="text-blue-200 text-sm">
                      Test your financial knowledge with today's challenge
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 border-2 border-blue-400 rounded-full transition-all duration-200 ${
                  selectedOption === 'scenario' ? 'bg-blue-400' : 'group-hover:bg-blue-400'
                }`}></div>
              </button>
            </div>
          </div>

          {/* Poll Results Visualization */}
          <div className="mt-8 pt-6 border-t border-blue-700">
            <div className="text-sm text-blue-200 mb-4 text-center">What others are choosing today:</div>
            
            {/* Leaderboard Choice */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-blue-100 flex items-center">
                  <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  Leaderboard
                </span>
                <span className="text-blue-300 font-semibold">45%</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-3">
                <div className="bg-blue-400 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '45%'}}></div>
              </div>
            </div>

            {/* Scenario Choice */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-blue-100 flex items-center">
                  <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  Financial Scenario
                </span>
                <span className="text-blue-300 font-semibold">55%</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '55%'}}></div>
              </div>
            </div>
          </div>

          {/* Daily Stats */}
          <div className="mt-8 pt-6 border-t border-blue-700">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-blue-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-300">127</div>
                <div className="text-sm text-blue-200">Active Users Today</div>
              </div>
              <div className="bg-blue-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-300">89%</div>
                <div className="text-sm text-blue-200">Completion Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Progress</h3>
            <p className="text-gray-600 mb-4">You've completed 12 scenarios this week!</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">75% to weekly goal</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Rank</h3>
            <div className="flex items-center">
              <div className="text-3xl font-bold text-blue-600 mr-2">#7</div>
              <div>
                <p className="text-gray-600">out of 127 users</p>
                <p className="text-sm text-green-600">↑ 3 positions this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App