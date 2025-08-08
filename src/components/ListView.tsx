'use client'

import { useState, useEffect } from 'react'

interface ListViewProps {
  numbers: number[]
  onClearList: () => void
}

type SortOrder = 'asc' | 'desc'

export default function ListView({ numbers, onClearList }: ListViewProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [sortedNumbers, setSortedNumbers] = useState<number[]>([])

  useEffect(() => {
    const sorted = [...numbers].sort((a, b) => {
      return sortOrder === 'asc' ? a - b : b - a
    })
    setSortedNumbers(sorted)
  }, [numbers, sortOrder])

  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
  }

  const getMinMax = () => {
    if (numbers.length === 0) return { min: null, max: null }
    return {
      min: Math.min(...numbers),
      max: Math.max(...numbers)
    }
  }

  const { min, max } = getMinMax()

  const getItemStyle = (number: number) => {
    if (numbers.length <= 1) return "bg-gray-50 border-gray-200"
    
    if (number === min && number === max) {
      return "bg-purple-100 border-purple-300 ring-2 ring-purple-200"
    } else if (number === min) {
      return "bg-blue-100 border-blue-300 ring-2 ring-blue-200"
    } else if (number === max) {
      return "bg-green-100 border-green-300 ring-2 ring-green-200"
    }
    return "bg-gray-50 border-gray-200 hover:bg-gray-100"
  }

  const getItemLabel = (number: number) => {
    if (numbers.length <= 1) return ""
    
    if (number === min && number === max) {
      return " (Only)"
    } else if (number === min) {
      return " (Lowest)"
    } else if (number === max) {
      return " (Highest)"
    }
    return ""
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Numbers List ({numbers.length})
        </h2>
        
        <div className="flex gap-3">
          <button
            onClick={toggleSort}
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2"
          >
            Sort {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
          
          {numbers.length > 0 && (
            <button
              onClick={onClearList}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Clear List
            </button>
          )}
        </div>
      </div>

      {numbers.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📝</div>
          <p className="text-gray-500 text-lg">
            No numbers added yet. Use the counter above to add some numbers!
          </p>
        </div>
      ) : (
        <>
          {/* Legend for highlighting */}
          {numbers.length > 1 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Legend:</p>
              <div className="flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
                  <span>Lowest Value</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                  <span>Highest Value</span>
                </div>
              </div>
            </div>
          )}

          {/* Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sortedNumbers.map((number, index) => (
              <div
                key={`${number}-${index}`}
                className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${getItemStyle(number)}`}
              >
                <div className="text-2xl font-bold text-gray-800">
                  {number}
                </div>
                {getItemLabel(number) && (
                  <div className="text-xs font-medium text-gray-600 mt-1">
                    {getItemLabel(number)}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">{numbers.length}</div>
              <div className="text-sm text-blue-800">Total Numbers</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
              <div className="text-2xl font-bold text-green-600">{max || 0}</div>
              <div className="text-sm text-green-800">Highest Value</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">{min || 0}</div>
              <div className="text-sm text-purple-800">Lowest Value</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

