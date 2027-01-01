"use client"

import { Check, Play, Plus } from "lucide-react"
import type { MovieSummary } from "@/lib/api"
import { formatDetail } from "@/lib/format"

interface MovieCardProps {
  movie: MovieSummary
  isInWatchlist: boolean
  onToggleWatchlist: (movie: MovieSummary) => void
  onClick: () => void
}

export function MovieCard({ movie, isInWatchlist, onToggleWatchlist, onClick }: MovieCardProps) {
  return (
    <article className="relative group transition duration-300 delay-150 hover:scale-125 hover:z-30 hover:shadow-2xl hover:shadow-black">
      <button
        type="button"
        onClick={onClick}
        aria-label={`View details for ${movie.title}`}
        className="block w-full aspect-[2/3] bg-gray-800 rounded-md overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      >
        <img
          src={movie.poster_url || "/placeholder.svg"}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h3 className="text-white font-bold text-sm mb-2">{movie.title}</h3>
          <p className="text-gray-300 text-xs mb-2 line-clamp-3">{formatDetail(movie.genre)}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">{formatDetail(movie.year)}</span>
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <Play className="w-4 h-4 text-black fill-current" />
            </span>
          </div>
        </div>
      </button>

      {/* Watchlist Toggle */}
      <button
        type="button"
        onClick={() => onToggleWatchlist(movie)}
        aria-pressed={isInWatchlist}
        aria-label={isInWatchlist ? `Remove ${movie.title} from Watchlist` : `Add ${movie.title} to Watchlist`}
        className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
          isInWatchlist
            ? "bg-red-600 border-red-600 text-white"
            : "bg-black/70 border-gray-400 text-white hover:bg-black/90 hover:border-white"
        }`}
      >
        {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </button>
    </article>
  )
}
