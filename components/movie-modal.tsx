"use client"

import type React from "react"

import { useEffect } from "react"
import useSWR from "swr"
import { Check, Plus, X } from "lucide-react"
import { getMovie, getTrailer, type MovieSummary } from "@/lib/api"
import { formatDetail, formatRating } from "@/lib/format"

interface MovieModalProps {
  movie: MovieSummary
  isInWatchlist: boolean
  onToggleWatchlist: (movie: MovieSummary) => void
  onClose: () => void
}

export function MovieModal({ movie, isInWatchlist, onToggleWatchlist, onClose }: MovieModalProps) {
  const { data: detail, isLoading } = useSWR(["movie", movie.id], () => getMovie(movie.id))

  const { data: trailer, isLoading: trailerLoading } = useSWR(["trailer", movie.id], () => getTrailer(movie.id))

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    document.addEventListener("keydown", handleEscape)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const title = detail?.title ?? movie.title
  const posterUrl = detail?.poster_url ?? movie.poster_url
  const genre = detail?.genre ?? movie.genre
  const year = detail?.year ?? movie.year
  const detailValue = (value: string | number | string[] | null | undefined) =>
    isLoading ? "Loading..." : formatDetail(value)

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-black rounded-lg border border-gray-800">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="aspect-video bg-gray-900 flex items-center justify-center text-gray-400">
          {trailer?.key ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
              title={`${title} trailer`}
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <p>{trailerLoading ? "Loading trailer..." : "Trailer not available"}</p>
          )}
        </div>

        <div className="p-6 md:p-8 grid gap-6 md:grid-cols-[240px_1fr]">
          {/* Poster */}
          <div className="aspect-[2/3] bg-gray-800 rounded-md overflow-hidden">
            {posterUrl ? (
              <img src={posterUrl} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4 text-center text-sm text-gray-400">
                Not available
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <h2 id="movie-modal-title" className="text-3xl font-bold text-white mb-2 pr-12">
              {title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-red-600 text-white text-sm rounded">{formatDetail(genre)}</span>
              <span className="text-gray-400 text-sm">Year: {formatDetail(year)}</span>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-gray-400 mb-1">IMDb Rating</dt>
                <dd className="text-white">
                  {isLoading ? "Loading..." : formatRating(detail?.imdb_rating)}
                </dd>
              </div>
              <div>
                <dt className="text-gray-400 mb-1">Plot</dt>
                <dd className="text-gray-200 leading-relaxed">{detailValue(detail?.plot)}</dd>
              </div>
              <div>
                <dt className="text-gray-400 mb-1">Lead Actors</dt>
                <dd className="text-white">{detailValue(detail?.actors)}</dd>
              </div>
              <div>
                <dt className="text-gray-400 mb-1">Awards &amp; Nominations</dt>
                <dd className="text-white">{detailValue(detail?.awards)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onToggleWatchlist(movie)}
              aria-pressed={isInWatchlist}
              className={`mt-6 inline-flex items-center gap-2 px-5 py-3 rounded font-bold transition-colors ${
                isInWatchlist ? "bg-white text-black hover:bg-gray-200" : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {isInWatchlist ? "In Watchlist" : "Add to Watchlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
