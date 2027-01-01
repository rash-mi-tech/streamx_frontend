// All API calls for StreamX live in this file.
//
// The app is wired to these endpoints:
//   GET    /api/movies?q=      -> MovieSummary[]
//   GET    /api/movies/:id     -> MovieDetail
//   GET    /api/mylist         -> MovieSummary[]
//   POST   /api/mylist/:id     -> add to watchlist
//   DELETE /api/mylist/:id     -> remove from watchlist
//
// Mock data is used while USE_MOCK is true. Flip it to false once a real
// backend serves the endpoints above; nothing else in the app needs to change.

export interface MovieSummary {
  id: number
  title: string
  genre: string | null
  year: number | null
  poster_url: string | null
}

export interface MovieDetail extends MovieSummary {
  imdb_rating: number | null
  plot: string | null
  actors: string[] | null
  awards: string | string[] | null
}

const API_BASE = "/api"
const USE_MOCK = false
const MOCK_LATENCY_MS = 120

// Fields that were never provided in the source data stay null so the UI
// renders "Not available" instead of inventing ratings, actors, or awards.
const MOCK_MOVIES: MovieDetail[] = [
  {
    id: 1,
    title: "The Magic Forest Adventure",
    genre: "Adventure",
    year: null,
    poster_url: "/luna-thumbnail.png",
    imdb_rating: null,
    plot: "Join Luna the rabbit as she discovers a magical forest filled with talking animals and sparkling streams.",
    actors: null,
    awards: null,
  },
  {
    id: 2,
    title: "Captain Whiskers' Pirate Ship",
    genre: "Adventure",
    year: null,
    poster_url: "/captain-whiskers-thumbnail.png",
    imdb_rating: null,
    plot: "Sail the seven seas with Captain Whiskers, a brave cat pirate searching for the legendary Golden Fish.",
    actors: null,
    awards: null,
  },
  {
    id: 3,
    title: "Princess Sparkle's Rainbow Castle",
    genre: "Fantasy",
    year: null,
    poster_url: "/princess-sparkle-thumbnail.png",
    imdb_rating: null,
    plot: "Follow Princess Sparkle as she paints her castle with all the colors of the rainbow using magic brushes.",
    actors: null,
    awards: null,
  },
  {
    id: 4,
    title: "Benny the Space Bear",
    genre: "Space Adventure",
    year: null,
    poster_url: "/benny-space-bear-thumbnail.png",
    imdb_rating: null,
    plot: "Blast off with Benny, a friendly bear astronaut who explores planets and makes alien friends.",
    actors: null,
    awards: null,
  },
  {
    id: 5,
    title: "The Singing Sunflower",
    genre: "Musical",
    year: null,
    poster_url: "/sunny-sunflower-thumbnail.png",
    imdb_rating: null,
    plot: "Meet Sunny, a sunflower who discovers she can sing and brings music to the entire garden.",
    actors: null,
    awards: null,
  },
  {
    id: 6,
    title: "Detective Doggy's Mystery",
    genre: "Mystery",
    year: null,
    poster_url: "/detective-doggy-thumbnail.png",
    imdb_rating: null,
    plot: "Help Detective Doggy solve the case of the missing birthday cake in this fun mystery adventure.",
    actors: null,
    awards: null,
  },
]

const myListIds = new Set<number>()

function mockDelay() {
  return new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS))
}

function toSummary(movie: MovieDetail): MovieSummary {
  const { id, title, genre, year, poster_url } = movie
  return { id, title, genre, year, poster_url }
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`)
  if (!response.ok) {
    throw new Error(`GET ${API_BASE}${path} failed with status ${response.status}`)
  }
  return response.json() as Promise<T>
}

async function send(path: string, method: "POST" | "DELETE"): Promise<void> {
  const response = await fetch(`${API_BASE}${path}`, { method })
  if (!response.ok) {
    throw new Error(`${method} ${API_BASE}${path} failed with status ${response.status}`)
  }
}

export async function searchMovies(query = ""): Promise<MovieSummary[]> {
  if (!USE_MOCK) {
    return getJson<MovieSummary[]>(`/movies?q=${encodeURIComponent(query)}`)
  }

  await mockDelay()
  const q = query.trim().toLowerCase()
  return MOCK_MOVIES.filter(
    (movie) =>
      q === "" ||
      movie.title.toLowerCase().includes(q) ||
      (movie.plot?.toLowerCase().includes(q) ?? false),
  ).map(toSummary)
}

export async function getMovie(id: number): Promise<MovieDetail | null> {
  if (!USE_MOCK) {
    return getJson<MovieDetail>(`/movies/${id}`)
  }

  await mockDelay()
  return MOCK_MOVIES.find((movie) => movie.id === id) ?? null
}

export async function getMyList(): Promise<MovieSummary[]> {
  if (!USE_MOCK) {
    return getJson<MovieSummary[]>("/mylist")
  }

  await mockDelay()
  return MOCK_MOVIES.filter((movie) => myListIds.has(movie.id)).map(toSummary)
}

export async function addToMyList(id: number): Promise<void> {
  if (!USE_MOCK) {
    await send(`/mylist/${id}`, "POST")
    return
  }

  await mockDelay()
  myListIds.add(id)
}

export async function removeFromMyList(id: number): Promise<void> {
  if (!USE_MOCK) {
    await send(`/mylist/${id}`, "DELETE")
    return
  }

  await mockDelay()
  myListIds.delete(id)
}

export async function getTrailer(id: number): Promise<{ key: string | null }> {
  return getJson<{ key: string | null }>(`/movies/${id}/trailer`)
}

export async function getTop10(): Promise<MovieSummary[]> {
  return getJson<MovieSummary[]>("/top10")
}
