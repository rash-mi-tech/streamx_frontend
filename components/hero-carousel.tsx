"use client"

import { useEffect, useState } from "react"
import type { MovieSummary } from "@/lib/api"

type Props = {
  movies: MovieSummary[]
  watchlistIds: MovieSummary["id"][]
  onSelectMovie: (movie: MovieSummary) => void
  onToggleWatchlist: (movie: MovieSummary) => void
}

export function HeroCarousel({ movies, watchlistIds, onSelectMovie, onToggleWatchlist }: Props) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = movies.length

  // move to the next slide every 6 seconds, unless the mouse or focus is on the banner
  useEffect(() => {
    if (paused || count < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearTimeout(timer)
  }, [index, paused, count])

  if (!count) return <div className="h-[75vh] bg-gray-900 animate-pulse" />

  const movie = movies[index % count]
  const saved = watchlistIds.has(movie.id)
  const step = (by: number) => setIndex((i) => (i + by + count) % count)
  const arrow = "absolute top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full bg-black/60 text-2xl text-white hover:bg-black"

  return (
    <section
      aria-label="Trending movies"
      className="relative h-[75vh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <img
        key={movie.id}
        src={(movie as MovieSummary & { backdrop_url?: string }).backdrop_url ?? movie.poster_url ?? "/placeholder.svg"}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      <div className="absolute bottom-14 left-4 right-4 md:left-20">
        <p className="mb-2 text-gray-300">#{(index % count) + 1} Trending</p>
        <h1 className="mb-5 max-w-3xl text-4xl font-bold text-white md:text-6xl">{movie.title}</h1>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => onSelectMovie(movie)} className="rounded-md bg-white px-6 py-3 font-bold text-black hover:bg-gray-200">
            More Info
          </button>
          <button type="button" onClick={() => onToggleWatchlist(movie)} className="rounded-md bg-gray-600/80 px-6 py-3 font-bold text-white hover:bg-gray-600">
            {saved ? "✓ In Watchlist" : "+ Add to Watchlist"}
          </button>
        </div>
      </div>

      <button type="button" aria-label="Previous movie" onClick={() => step(-1)} className={`${arrow} left-3`}>‹</button>
      <button type="button" aria-label="Next movie" onClick={() => step(1)} className={`${arrow} right-3`}>›</button>

      <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
        {movies.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-label={`Show ${m.title}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full ${i === index % count ? "w-8 bg-white" : "w-2 bg-gray-500"}`}
          />
        ))}
      </div>
    </section>
  )
}
