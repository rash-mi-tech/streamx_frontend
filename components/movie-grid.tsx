import { MovieCard } from "@/components/movie-card"
import type { MovieSummary } from "@/lib/api"

interface MovieGridProps {
  movies: MovieSummary[]
  watchlistIds: ReadonlySet<number>
  onSelectMovie: (movie: MovieSummary) => void
  onToggleWatchlist: (movie: MovieSummary) => void
}

export function MovieGrid({ movies, watchlistIds, onSelectMovie, onToggleWatchlist }: MovieGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isInWatchlist={watchlistIds.has(movie.id)}
          onClick={() => onSelectMovie(movie)}
          onToggleWatchlist={onToggleWatchlist}
        />
      ))}
    </div>
  )
}
