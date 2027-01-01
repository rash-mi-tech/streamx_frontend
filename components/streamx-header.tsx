"use client"

import type React from "react"

import { useState } from "react"
import { Bookmark } from "lucide-react"
import { StreamXWordmark } from "@/components/streamx-wordmark"

interface StreamXHeaderProps {
  onSignOut: () => void
  onHome: () => void
  onCategoryFilter: (category: string | null) => void
  onSearch: (query: string) => void
  onWatchlist: () => void
  isWatchlistView: boolean
}

export function StreamXHeader({
  onSignOut,
  onHome,
  onCategoryFilter,
  onSearch,
  onWatchlist,
  isWatchlistView,
}: StreamXHeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
    setShowSearch(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        {/* StreamX wordmark */}
        <div className="flex items-center space-x-8">
          <button
            type="button"
            onClick={onHome}
            aria-label="StreamX home"
            className="hover:opacity-80 transition-opacity"
          >
            <StreamXWordmark className="text-2xl md:text-3xl" />
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
            <button onClick={onHome} className="text-white hover:text-gray-300 transition-colors">
              Home
            </button>
            <button
              onClick={() => onCategoryFilter("Adventure")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Adventure
            </button>
            <button
              onClick={() => onCategoryFilter("Fantasy")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Fantasy
            </button>
            <button
              onClick={() => onCategoryFilter("Mystery")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Mystery
            </button>
            <button
              onClick={() => onCategoryFilter("Comedy")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Comedy
            </button>
            <button
              onClick={onWatchlist}
              aria-current={isWatchlistView ? "page" : undefined}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Watchlist
            </button>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-black/80 border border-gray-600 text-white px-3 py-1 rounded-l focus:outline-none focus:border-red-500"
                  autoFocus
                />
                <button type="submit" className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-r transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="ml-2 text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowSearch(true)}
                aria-label="Search"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Mobile Watchlist */}
          <button
            type="button"
            onClick={onWatchlist}
            aria-label="Watchlist"
            aria-current={isWatchlistView ? "page" : undefined}
            className="md:hidden text-white hover:text-gray-300 transition-colors"
          >
            <Bookmark className={`w-5 h-5 ${isWatchlistView ? "fill-current" : ""}`} />
          </button>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 0V3m0 4l4 4H5l4-4z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-sm font-bold">S</div>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-sm border border-gray-800 rounded-md shadow-lg">
                <div className="py-1">
                  <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800">
                    👤 Manage Profiles
                  </button>
                  <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800">
                    ⚙️ Account Settings
                  </button>
                  <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800">
                    ❓ Help Center
                  </button>
                  <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800">
                    📊 Viewing Activity
                  </button>
                  <hr className="border-gray-800" />
                  <button
                    onClick={() => {
                      setShowDropdown(false)
                      onSignOut()
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800"
                  >
                    🚪 Sign out of StreamX
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
