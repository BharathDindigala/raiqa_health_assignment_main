'use client'

import { useState, useEffect } from 'react'
import Counter from '@/components/Counter'
import ListView from '@/components/ListView'

export default function Home() {
  const [numbers, setNumbers] = useState<number[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedNumbers = localStorage.getItem('raiqa-health-numbers')
    if (savedNumbers) {
      try {
        const parsedNumbers = JSON.parse(savedNumbers)
        if (Array.isArray(parsedNumbers)) {
          setNumbers(parsedNumbers)
        }
      } catch (error) {
        console.error('Error parsing saved numbers:', error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever numbers change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('raiqa-health-numbers', JSON.stringify(numbers))
    }
  }, [numbers, isLoaded])

  const addNumber = (number: number) => {
    // Prevent duplicates (bonus feature)
    if (!numbers.includes(number)) {
      setNumbers(prev => [...prev, number])
    }
  }

  const clearList = () => {
    setNumbers([])
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              🏥 RAIQA Health Assignment
            </h1>
            <p className="text-gray-600 text-lg">
              Counter App with List Management & Sorting
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Counter onAddNumber={addNumber} />
        <ListView numbers={numbers} onClearList={clearList} />
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">
            Built By Bharath Chandra
          </p>
           
        </div>
      </footer>
    </main>
  )
}

