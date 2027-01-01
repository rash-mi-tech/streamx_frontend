import type { MovieSummary } from "@/lib/api"

export function TopTen({ movies, onSelectMovie }: { movies: MovieSummary[]; onSelectMovie: (m: MovieSummary) => void }) {
  if (!movies.length) return null
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 pt-6 text-white">Top 10 This Week</h2>
      <div className="flex gap-6 overflow-x-auto overflow-y-hidden py-3">
        {movies.map((movie, i) => (
          <button
            key={movie.id}
            type="button"
            onClick={() => onSelectMovie(movie)}
            aria-label={`Number ${i + 1}: ${movie.title}`}
            className="flex shrink-0 items-end transition-transform hover:scale-105"
          >
            <span className="text-9xl font-bold leading-none -mr-3 text-black [-webkit-text-stroke:3px_#9ca3af]">
              {i + 1}
            </span>
            <img src={movie.poster_url ?? "/placeholder.svg"} alt="" className="relative w-36 aspect-[2/3] object-cover rounded-md" />
          </button>
        ))}
      </div>
    </section>
  )
}
