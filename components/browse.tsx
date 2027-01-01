"use client"

import { useCallback, useState } from "react"
import useSWR from "swr"
import { MovieGrid } from "@/components/movie-grid"
import { TopTen } from "@/components/top-ten"
import { HeroCarousel } from "@/components/hero-carousel"
import { MovieModal } from "@/components/movie-modal"
import { StreamXHeader } from "@/components/streamx-header"
import { addToMyList, getMyList, removeFromMyList, searchMovies, getTop10, type MovieSummary } from "@/lib/api"

interface BrowseProps {
  onSignOut: () => void
}

export function Browse({ onSignOut }: BrowseProps) {
  const [selectedMovie, setSelectedMovie] = useState<MovieSummary | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [view, setView] = useState<"home" | "watchlist">("home")

  const { data: top10 = [] } = useSWR("top10", getTop10, { revalidateOnFocus: false })
  const { data: movies = [], isLoading } = useSWR(`movies:${searchQuery}`, () => searchMovies(searchQuery))
  const { data: watchlist = [], mutate: mutateWatchlist } = useSWR("mylist", getMyList, {
    revalidateOnFocus: false,
  })

  const watchlistIds = new Set(watchlist.map((movie) => movie.id))

  const closeModal = useCallback(() => setSelectedMovie(null), [])

  const toggleWatchlist = (movie: MovieSummary) => {
    const inList = watchlistIds.has(movie.id)
    const nextList = inList ? watchlist.filter((item) => item.id !== movie.id) : [...watchlist, movie]

    void mutateWatchlist(
      async () => {
        if (inList) {
          await removeFromMyList(movie.id)
        } else {
          await addToMyList(movie.id)
        }
        return getMyList()
      },
      { optimisticData: nextList, revalidate: false, rollbackOnError: true },
    ).catch(() => null)
  }

  const handleHome = () => {
    setView("home")
    setCategoryFilter(null)
    setSearchQuery("")
  }

  const handleCategoryFilter = (category: string | null) => {
    setView("home")
    setCategoryFilter(category)
    setSearchQuery("")
  }

  const handleSearch = (query: string) => {
    setView("home")
    setCategoryFilter(null)
    setSearchQuery(query)
  }

  const handleWatchlist = () => {
    setView("watchlist")
    setCategoryFilter(null)
    setSearchQuery("")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <StreamXHeader
        onSignOut={onSignOut}
        onHome={handleHome}
        onCategoryFilter={handleCategoryFilter}
        onSearch={handleSearch}
        onWatchlist={handleWatchlist}
        isWatchlistView={view === "watchlist"}
      />

      {/* Featured banner */}
      {view !== "watchlist" && !searchQuery && !categoryFilter ? (
        <HeroCarousel
          movies={top10.slice(0, 5)}
          watchlistIds={watchlistIds}
          onSelectMovie={setSelectedMovie}
          onToggleWatchlist={toggleWatchlist}
        />
      ) : (
        <div className="h-24" />
      )}

      {/* Movies Grid */}
      <div className="px-4 md:px-12 pb-8">
        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pt-6" aria-label="Loading movies">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="aspect-[2/3] rounded-md bg-gray-800 animate-pulse" />
            ))}
          </div>
        )}
        {view === "watchlist" ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-white">Watchlist</h2>
            {watchlist.length === 0 ? (
              <p className="text-gray-400">Your watchlist is empty. Add movies with the + button.</p>
            ) : (
              <MovieGrid
                movies={watchlist}
                watchlistIds={watchlistIds}
                onSelectMovie={setSelectedMovie}
                onToggleWatchlist={toggleWatchlist}
              />
            )}
          </>
        ) : searchQuery ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-white">Search Results for &quot;{searchQuery}&quot;</h2>
            <MovieGrid
              movies={movies}
              watchlistIds={watchlistIds}
              onSelectMovie={setSelectedMovie}
              onToggleWatchlist={toggleWatchlist}
            />
          </>
        ) : categoryFilter ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-white">{categoryFilter} Movies</h2>
            <MovieGrid
              movies={movies.filter((movie) => movie.genre === categoryFilter)}
              watchlistIds={watchlistIds}
              onSelectMovie={setSelectedMovie}
              onToggleWatchlist={toggleWatchlist}
            />
          </>
        ) : (
          <>
            <TopTen movies={top10} onSelectMovie={setSelectedMovie} />

            <h2 className="text-2xl font-bold mb-6 text-white">Popular Movies</h2>
            <MovieGrid
              movies={movies.slice(0, 18)}
              watchlistIds={watchlistIds}
              onSelectMovie={setSelectedMovie}
              onToggleWatchlist={toggleWatchlist}
            />

            <h2 className="text-2xl font-bold mb-6 mt-12 text-white">Adventure Movies</h2>
            <MovieGrid
              movies={movies.filter((movie) => movie.genre === "Adventure").slice(0, 12)}
              watchlistIds={watchlistIds}
              onSelectMovie={setSelectedMovie}
              onToggleWatchlist={toggleWatchlist}
            />

            <h2 className="text-2xl font-bold mb-6 mt-12 text-white">Fantasy &amp; Magic</h2>
            <MovieGrid
              movies={movies.filter((movie) => movie.genre === "Fantasy").slice(0, 12)}
              watchlistIds={watchlistIds}
              onSelectMovie={setSelectedMovie}
              onToggleWatchlist={toggleWatchlist}
            />
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="text-center space-y-2">
          <p className="text-gray-400 text-sm">
            Contact:{" "}
            <a
              href="https://github.com/ArkMaster123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 hover:text-red-400 transition-colors underline"
            >
              https://github.com/ArkMaster123
            </a>
          </p>
          <p className="text-gray-400 text-sm">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </footer>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          isInWatchlist={watchlistIds.has(selectedMovie.id)}
          onToggleWatchlist={toggleWatchlist}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
