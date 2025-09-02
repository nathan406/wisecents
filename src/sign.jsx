import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Sign() {
  const navigate = useNavigate()
  const [selectedMethod, setSelectedMethod] = useState('')

  const handleBackToHome = () => {
    navigate('/')
  }

  const handleMethodSelect = (method) => {
    setSelectedMethod(method)
  }

  const handleSignIn = () => {
    if (selectedMethod) {
      // Simulate sign-in process and redirect to home
      navigate('/home')
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">WiseCents</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Choose your preferred sign-in method</p>
        </div>

        {/* Dark Blue Themed Sign In Card */}
        <div className="bg-blue-900 rounded-lg shadow-xl p-8 space-y-6">
          <h3 className="text-xl font-semibold text-white text-center mb-6">
            How would you like to sign in?
          </h3>

          {/* Google Sign In Option */}
          <div className="poll-option">
            <button 
              onClick={() => handleMethodSelect('google')}
              className={`w-full flex items-center justify-between px-6 py-4 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 transition-all duration-200 group ${
                selectedMethod === 'google' 
                  ? 'border-blue-500 bg-blue-600' 
                  : 'border-blue-700 bg-blue-800 hover:bg-blue-700'
              }`}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <span className="text-white font-medium group-hover:text-blue-100">
                  Continue with Google
                </span>
              </div>
              <div className={`w-5 h-5 border-2 border-blue-400 rounded-full transition-all duration-200 ${
                selectedMethod === 'google' ? 'bg-blue-400' : 'group-hover:bg-blue-400'
              }`}></div>
            </button>
          </div>

          {/* Facebook Sign In Option */}
          <div className="poll-option">
            <button 
              onClick={() => handleMethodSelect('facebook')}
              className={`w-full flex items-center justify-between px-6 py-4 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 transition-all duration-200 group ${
                selectedMethod === 'facebook' 
                  ? 'border-blue-500 bg-blue-600' 
                  : 'border-blue-700 bg-blue-800 hover:bg-blue-700'
              }`}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <span className="text-white font-medium group-hover:text-blue-100">
                  Continue with Facebook
                </span>
              </div>
              <div className={`w-5 h-5 border-2 border-blue-400 rounded-full transition-all duration-200 ${
                selectedMethod === 'facebook' ? 'bg-blue-400' : 'group-hover:bg-blue-400'
              }`}></div>
            </button>
          </div>

          {/* Sign In Button - appears after method selection */}
          {selectedMethod && (
            <div className="mt-6 pt-4 border-t border-blue-700">
              <button 
                onClick={handleSignIn}
                className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Sign In with {selectedMethod === 'google' ? 'Google' : 'Facebook'}
              </button>
            </div>
          )}

          {/* Poll Results Visualization */}
          <div className="mt-8 pt-6 border-t border-blue-700">
            <div className="text-sm text-blue-200 mb-4 text-center">Popular choice among users:</div>
            
            {/* Google Usage Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-blue-100 flex items-center">
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  Google
                </span>
                <span className="text-blue-300 font-semibold">68%</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-3">
                <div className="bg-blue-400 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '68%'}}></div>
              </div>
            </div>

            {/* Facebook Usage Bar */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-blue-100 flex items-center">
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                  Facebook
                </span>
                <span className="text-blue-300 font-semibold">32%</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{width: '32%'}}></div>
              </div>
            </div>
          </div>

          {/* Security Note */}
          <div className="bg-blue-800 rounded-lg p-4 mt-6">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-blue-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-9a2 2 0 00-2-2H6a2 2 0 00-2 2v9a2 2 0 002 2zm10-12V6a4 4 0 00-8 0v3" />
              </svg>
              <span className="text-blue-100 text-sm">Your data is secure and encrypted</span>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            By signing in, you agree to our{' '}
            <a href="#" className="text-blue-600 hover:text-blue-500 underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-blue-600 hover:text-blue-500 underline">Privacy Policy</a>
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <button 
            onClick={handleBackToHome}
            className="text-blue-600 hover:text-blue-500 font-medium transition-colors duration-200"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sign