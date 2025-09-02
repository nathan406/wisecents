import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Question() {
  const navigate = useNavigate()
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [timeLeft, setTimeLeft] = useState(10)
  const [showResults, setShowResults] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  // Sample financial scenario
  const scenario = {
    question: "Sarah has $10,000 in savings and wants to invest for her retirement in 30 years. She's considering three options. Which investment strategy would likely provide the best long-term growth for her retirement fund?",
    options: [
      {
        id: 'a',
        text: 'Keep all money in a high-yield savings account (2% annual return)',
        percentage: 15,
        isCorrect: false
      },
      {
        id: 'b',
        text: 'Invest in a diversified stock market index fund (average 7-10% annual return)',
        percentage: 70,
        isCorrect: true
      },
      {
        id: 'c',
        text: 'Buy individual stocks of trendy companies she heard about on social media',
        percentage: 15,
        isCorrect: false
      }
    ],
    explanation: {
      correct: "Option B is correct! A diversified stock market index fund is typically the best choice for long-term retirement investing. Here's why:",
      reasons: [
        "Time Horizon: With 30 years until retirement, Sarah has enough time to ride out market volatility and benefit from compound growth.",
        "Historical Performance: Stock market index funds have historically averaged 7-10% annual returns over long periods.",
        "Diversification: Index funds spread risk across hundreds or thousands of companies, reducing the impact of any single company's poor performance.",
        "Low Fees: Index funds typically have very low expense ratios, meaning more of your money stays invested.",
        "Compound Interest: At 8% average return, Sarah's $10,000 could grow to approximately $100,000 in 30 years!"
      ],
      whyOthersWrong: {
        a: "While safe, a 2% return barely keeps up with inflation. Over 30 years, this would only grow to about $18,000.",
        c: "Individual stock picking, especially based on social media trends, is extremely risky and often leads to poor returns due to lack of diversification."
      }
    }
  }

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showResults) {
      handleTimeUp()
    }
  }, [timeLeft, showResults])

  const handleAnswerSelect = (answerId) => {
    if (!showResults) {
      setSelectedAnswer(answerId)
    }
  }

  const handleSubmit = () => {
    if (selectedAnswer) {
      setShowResults(true)
    }
  }

  const handleTimeUp = () => {
    setShowResults(true)
  }

  const handleShowExplanation = () => {
    setShowExplanation(true)
  }

  const handleBackToHome = () => {
    navigate('/home')
  }

  if (showExplanation) {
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

        {/* Explanation Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Detailed Explanation</h2>
              <p className="text-green-600 font-semibold">{scenario.explanation.correct}</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Why this is the best choice:</h3>
                <div className="space-y-3">
                  {scenario.explanation.reasons.map((reason, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <span className="text-blue-600 text-sm font-semibold">{index + 1}</span>
                      </div>
                      <p className="text-gray-700">{reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Why the other options aren't ideal:</h3>
                <div className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-800 mb-2">Option A - High-yield savings account:</h4>
                    <p className="text-red-700">{scenario.explanation.whyOthersWrong.a}</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-800 mb-2">Option C - Individual trendy stocks:</h4>
                    <p className="text-red-700">{scenario.explanation.whyOthersWrong.c}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Key Takeaway</h3>
                <p className="text-blue-800">
                  For long-term investing (10+ years), diversified index funds typically offer the best balance of growth potential and risk management. 
                  The power of compound interest over decades can turn modest investments into substantial retirement funds.
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <button 
                onClick={handleBackToHome}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Continue Learning
              </button>
            </div>
          </div>
        </div>
      </div>
    )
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

      {/* Question Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Timer */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-2xl font-bold ${
            timeLeft <= 3 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
          }`}>
            {timeLeft}
          </div>
          <p className="text-gray-600 mt-2">seconds remaining</p>
        </div>

        {/* Question Card */}
        <div className="bg-blue-900 rounded-lg shadow-xl p-8 mb-8 border border-blue-800">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Today's Financial Scenario</h2>
            <p className="text-lg text-blue-100 leading-relaxed">{scenario.question}</p>
          </div>

          {/* Answer Options */}
          <div className="space-y-4">
            {scenario.options.map((option) => (
              <div key={option.id} className="relative">
                <button
                  onClick={() => handleAnswerSelect(option.id)}
                  disabled={showResults}
                  className={`w-full text-left p-6 rounded-lg border-2 transition-all duration-200 ${
                    showResults
                      ? option.isCorrect
                        ? 'border-green-500 bg-green-50'
                        : selectedAnswer === option.id
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-300 bg-white'
                      : selectedAnswer === option.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 ${
                        showResults
                          ? option.isCorrect
                            ? 'border-green-500 bg-green-500 text-white'
                            : selectedAnswer === option.id
                            ? 'border-red-500 bg-red-500 text-white'
                            : 'border-gray-400'
                          : selectedAnswer === option.id
                          ? 'border-blue-500 bg-blue-500 text-white'
                          : 'border-gray-400'
                      }`}>
                        <span className="font-semibold">{option.id.toUpperCase()}</span>
                      </div>
                      <span className="text-gray-900 font-medium">{option.text}</span>
                    </div>
                    {showResults && (
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">{option.percentage}%</div>
                        <div className="text-sm text-gray-500">of users</div>
                      </div>
                    )}
                  </div>
                  {showResults && (
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                            option.isCorrect ? 'bg-green-500' : 'bg-gray-400'
                          }`}
                          style={{width: `${option.percentage}%`}}
                        ></div>
                      </div>
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          {!showResults && selectedAnswer && (
            <div className="text-center mt-8">
              <button
                onClick={handleSubmit}
                className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 border border-blue-200"
              >
                Submit Answer
              </button>
            </div>
          )}

          {/* Results Actions */}
          {showResults && (
            <div className="text-center mt-8 space-y-4">
              <div className="text-lg font-semibold">
                {selectedAnswer === scenario.options.find(opt => opt.isCorrect)?.id ? (
                  <span className="text-green-400">🎉 Correct! Well done!</span>
                ) : selectedAnswer ? (
                  <span className="text-red-400">Not quite right, but great effort!</span>
                ) : (
                  <span className="text-blue-200">Time's up!</span>
                )}
              </div>
              <button
                onClick={handleShowExplanation}
                className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 border border-blue-200"
              >
                See Detailed Explanation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Question