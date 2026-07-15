import React from 'react'

export default function Navbar() {
  return (
    <nav className="bg-dark-800 border-b border-dark-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Sora Logo */}
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Sora 3
          </h1>
        </div>

        <div className="flex items-center space-x-6">
          <a href="#" className="text-dark-300 hover:text-white transition">
            About
          </a>
          <a href="#" className="text-dark-300 hover:text-white transition">
            Docs
          </a>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:from-blue-600 hover:to-purple-700 transition font-semibold">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  )
}
