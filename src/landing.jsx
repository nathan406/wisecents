import React from 'react'
import { useNavigate } from 'react-router-dom'

function Landing() {
  const navigate = useNavigate()

  const handleSignInClick = () => {
    navigate('/sign-in')
  }

  const handleGetStarted = () => {
    // For demo purposes, go directly to home
    // In real app, this would go to sign-in first
    navigate('/home')
  }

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
            
            {/* Sign In Button */}
            <div className="flex items-center">
              <button 
                onClick={handleSignInClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Test Your Financial Literacy
            <span className="block text-blue-600">One Scenario at a Time</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Wisecents is not just another financial management tool. It's a financial literacy game that challenges you 
            with daily real-world financial scenarios to assess and improve your money skills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleSignInClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200"
            >
              Start Playing Now
            </button>
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Wisecents Works
            </h2>
            <p className="text-lg text-gray-600">
              A fun and engaging approach to building financial literacy
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Daily Financial Scenarios</h3>
              <p className="text-gray-600">
                Face a new real-world financial challenge every day that tests your knowledge and decision-making skills.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Timed Challenges</h3>
              <p className="text-gray-600">
                Answer within a time limit to earn bonus points and build your financial decision-making speed.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Learn & Improve</h3>
              <p className="text-gray-600">
                Get detailed explanations for every scenario to understand the reasoning behind financial best practices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Poll-like Features Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Compete and Compare
            </h2>
            <p className="text-lg text-gray-600">
              See how your financial knowledge stacks up against others
            </p>
          </div>
          
          {/* Leaderboard Poll Card */}
          <div className="bg-blue-900 rounded-lg shadow-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              What makes Wisecents different?
            </h3>

            <div className="space-y-4">
              {/* Leaderboard Option */}
              <div className="poll-option">
                <div className="w-full flex items-center justify-between px-6 py-4 border-2 border-blue-700 rounded-lg bg-blue-800">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <h4 className="text-white font-semibold text-lg">
                        Interactive Leaderboards
                      </h4>
                      <p className="text-blue-200 text-sm">
                        Compete with others and track your ranking over time
                      </p>
                    </div>
                  </div>
                  <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                </div>
              </div>

              {/* Daily Scenario Option */}
              <div className="poll-option">
                <div className="w-full flex items-center justify-between px-6 py-4 border-2 border-blue-700 rounded-lg bg-blue-800">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <h4 className="text-white font-semibold text-lg">
                        Real-World Financial Scenarios
                      </h4>
                      <p className="text-blue-200 text-sm">
                        Learn through practical challenges you'll face in real life
                      </p>
                    </div>
                  </div>
                  <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Poll Results Visualization */}
            <div className="mt-8 pt-6 border-t border-blue-700">
              <div className="text-sm text-blue-200 mb-4 text-center">Why users choose Wisecents:</div>
              
              {/* Leaderboard Choice */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-blue-100 flex items-center">
                    <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                      <svg className="w-2.5 h-2.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    Interactive Leaderboards
                  </span>
                  <span className="text-blue-300 font-semibold">72%</span>
                </div>
                <div className="w-full bg-blue-800 rounded-full h-3">
                  <div className="bg-blue-400 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '72%'}}></div>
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
                    Real-World Scenarios
                  </span>
                  <span className="text-blue-300 font-semibold">85%</span>
                </div>
                <div className="w-full bg-blue-800 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '85%'}}></div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-blue-700">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-blue-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-300">1,247</div>
                  <div className="text-sm text-blue-200">Active Players</div>
                </div>
                <div className="bg-blue-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-300">89%</div>
                  <div className="text-sm text-blue-200">Completion Rate</div>
                </div>
                <div className="bg-blue-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-300">365+</div>
                  <div className="text-sm text-blue-200">Daily Scenarios</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Test Your Financial Knowledge?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who are already improving their financial literacy with Wisecents.
          </p>
          <button 
            onClick={handleSignInClick}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200"
          >
            Start Playing Now
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">WiseCents</h3>
            <p className="text-gray-400 mb-4">
              Making financial literacy engaging and accessible to everyone.
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 WiseCents. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing