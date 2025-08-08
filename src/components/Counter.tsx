'use client'

import { useState, useEffect } from 'react'

interface CounterProps {
  onAddNumber: (number: number) => void
}

export default function Counter({ onAddNumber }: CounterProps) {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const decrement = () => {
    setCount(prev => Math.max(0, prev - 1))
  }

  const addToList = () => {
    if (count > 0) {
      onAddNumber(count)
      setCount(0) // Reset counter after adding
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Counter
      </h2>
      
      {/* Counter Display */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full text-white text-4xl font-bold shadow-lg">
          {count}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center items-center gap-4 mb-6">
        <button
          onClick={decrement}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105 text-xl"
          disabled={count === 0}
        >
          -
        </button>
        
        <button
          onClick={increment}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105 text-xl"
        >
          +
        </button>
      </div>

      {/* Add Button */}
      <div className="text-center">
        <button
          onClick={addToList}
          disabled={count === 0}
          className={`font-bold py-3 px-8 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 ${
            count > 0
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Add to List
        </button>
      </div>

      {count === 0 && (
        <p className="text-center text-gray-500 mt-4 text-sm">
          Increment the counter to add numbers to the list
        </p>
      )}
    </div>
  )
}

