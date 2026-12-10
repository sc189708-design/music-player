import { useState } from "react";
import YouTubeSearch from "./components/YoutubeSearch";
interface YouTubeSong {
  videoId: string;
  title: string;
  artist: string;
  thumbnail: string
}

import {
  AudioLines,
  Home,
  Search,
  Heart,
  Library,
  Plus,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  MoreHorizontal,
} from "lucide-react"

type Track = {
  id: number,
  title: string,
  artist: string,
  cover: string,
  category: string
}

const tracks: Track[] = [
  {
    id: 1,
    title: 'Midnight city',
    artist: 'suraj chandel',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500',
    category: 'Electronic',
  },

  {
    id: 2,
    title: 'Parple skies',
    artist: 'Luna waves',
    cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500',
    category: 'chill',
  },

  {
    id: 3,
    title: 'Lost in Sounds',
    artist: 'Neon Dreams',
    cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500',
    category: 'pop',
  },

  {
    id: 4,
    title: 'After Hours',
    artist: 'Velvet Echo',
    cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500',
    category: 'ambient',
  },
]

function App() {
  const [currenttrack, setcurrenttrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [search, setSearch] = useState('');
  const [favorties, setfavorties] = useState<number[]>([]);
  const [youtubeSong, SetYoutubeSong] = useState<YouTubeSong[]>([]);
  const [loading, SetLoading] = useState(false);

  const filtertracks = tracks.filter((tracks) =>
    `${tracks.title} ${tracks.artist} ${tracks.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  function playtrack(track: Track) {
    setcurrenttrack(track)
    setIsPlaying(true)
  }

  function nextTrack() {
    const index = tracks.findIndex(
      (track) => track.id === currenttrack.id
    )
    setcurrenttrack(tracks[(index + 1) % tracks.length]),
      setIsPlaying(true)
  }

  function priviousTrack() {
    const index = tracks.findIndex(
      (track) => track.id === currenttrack.id
    )
    setcurrenttrack(
      tracks[(index - 1 + tracks.length) % tracks.length]
    )
    setIsPlaying(true)
  }

  function toggleFavorite(id: number) {
    setfavorties((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  const searchYouTube = async (qurey: string) => {
    if (!qurey.trim()) {
      SetYoutubeSong([])
      return;
    }
    try {
      SetLoading(true);
      const response = await fetch(`http://localhost:4300/api/youtube/search?q=${encodeURIComponent(qurey)}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Search failed')
      }
      SetYoutubeSong(data.songs);
    } catch (error) {
      console.error("YouTube Search Error", error)
    } finally {
      SetLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[09090f] text-white">
      <div className="flex min-h-screen">
        {/* slider */}
        <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-[#0d0c15] p-6 md:flex md:flex-col">
          <div className="mb-10 flex items-center gap-3">
            <div className="rounded-xl bg-violet-60 p-2">
              <AudioLines size={25} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              On<span className="text-violet-400">Fire</span>
            </span>
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Menu
          </p>
          <nav className="space-y-2">
            <button className="flex w-full items-center gap-3 rounded-xl bg-violet-500/15 px-4 py-3 text-left text-violet-300">
              <Home size={19} />
              Home
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl bg-violet-500/15 px-4 py-3 text-left text-violet-300">
              <Search size={19} />
              Discover</button>
            <button className="flex w-full items-center gap-3 rounded-xl bg-violet-500/15 px-4 py-3 text-left text-violet-300">
              <Library size={19} />
              Your Library
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl bg-violet-500/15 px-4 py-3 text-left text-violet-300">
              <Heart size={19} />
              Favoritesd
              <span className="ml-auto text-xs">
                {favorties.length}
              </span>
            </button>
          </nav>
          <div className="mb-4 mt-10 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Playlist
            </p>
            <button
              aria-label="Add playlist"
              className="text-gray-400 hover:text-white">
              <Plus size={19} />
            </button>
          </div>
          <div className="space-y-4 text-sm text-gray-400">
            <p className=" cursor-pointer hover:text-white">
              Late Night Vibes
            </p>
            <p className="cursor-pointer hover:text-white">
              Foucs Mode
            </p>
            <p className="cursor-pointer hover:text-white">
              Weekend Energy
            </p>
          </div>

          <div className="mt-auto mb-25 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
            <AudioLines className="mb-3 text-violet-400 " size={24} />
            <p className="font-semibold">Your sound. Your world</p>
            <p className="text-sm mt-2 leading-5 text-gray-500">Discover your favorite track</p>
          </div>
        </aside>
        {/* Main content */}
        <main className="min-w-0 flex-1 px-5 pb-36 pt-6 md:px-10 md:pt-9">
          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-violet-300">
                YOUR MUSIC, YOUR MOOD
              </p>
              <h1 className="mt-2 text-3xl font-black md:text-4xl">
                Find your rhythm.
              </h1>
              <p className="mt-2 text-sm text-violet-400">
                A little music can change everything.
              </p>
            </div>
            <div className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 sm:w-72">
              <Search size={18} className="shrink-0 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    searchYouTube(search)
                  }
                }}
                placeholder="Search song or artists..."
                aria-label="Search song or artists"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {loading && <p>Searching songs...</p>}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {youtubeSong.map((song) => (
                <div
                  key={song.videoId}
                  className="cursor-pointer rounded-xl bg-gray-900 p-3"
                >
                  <img
                    src={song.thumbnail}
                    alt={song.title}
                    className="w-full rounded-lg"
                  />

                  <h3 className="mt-2 font-semibold">
                    {song.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {song.artist}
                  </p>
                </div>
              ))}
            </div>
            <YouTubeSearch/>
          </header>

          {/* Featured section */}
          <section className=" relative mb-10 overflow-hidden rounded-3xl border border-violet-300/15 bg-linear-to-br from-[#33205d] to-[#1111b] p-6 md:p-9">
            <div className="relative z-10 max-w-lg">
              <span className=" rounded-full border border-violet-300/30 bg-violet-300/10 px-3 py-1 text-xs text-violet-200">
                FEATURED MIX
              </span>
              <h2 className="mt-5 font-bold text-3xl md:text-4xl">
                Escape the ordinary.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-300">
                Discover sounds that much your mood, from
                peaceful night to energetic mornings.
              </p>
              <button
                onChange={() => playtrack(tracks[0])}
                className="mt-6 flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-violet-180">
                <Play size={18} fill="currentColor" />
                Start listening
              </button>
            </div>

            <div className=" pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
          </section>

          {/* song grid */}
          <section>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-sm text-violet-300">MADE FOR YOU</p>
                <h2 className="mt-1 text-2xl font-bold "> Discober music</h2>
              </div>
              <span className="text-sm text-gray-500">
                {filtertracks.length} tracks
              </span>
            </div>
            {filtertracks.length === 0 ? (
              <div className=" rounded-2xl border border-white/10 p-8 text-center text-gray-500">
                No tracks found. Try another search.
              </div>
            ) : (
              <div className=" grid grid-cols-2 gap-4 lg:grid-cols-4">
                {filtertracks.map((track) => (
                  <article
                    key={track.id}
                    className=" group min-w-0 rounded-2xl border border-white/6 bg-white/25 p-3 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/50  "
                  >
                    <div className=" relative">
                      <img
                        src={track.cover}
                        alt={`${track.title}, artwork`}
                        loading="lazy"
                        className=" aspect-square rounded-xl w-full object-cover" />

                      <button
                        onClick={() => playtrack(track)}
                        aria-label={`Play${track.title}`}
                        className=" absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-violet-500 text-white shadow-lg transition hover:scale-105 hover:bg-violet-400">
                        {isPlaying && currenttrack.id === track.id ? (
                          <Pause size={19} fill="currentcolor" />
                        ) : (
                          <Play size={19} fill="currentcolor" />
                        )}
                      </button>
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-1">
                      <div className="min-w-0">
                        <h3 className=" truncate font-semibold">
                          {track.title}
                        </h3>
                        <p className="mt-1 truncate text-sm text-gray-400">
                          {track.artist}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleFavorite(track.id)}
                        aria-label={
                          favorties.includes(track.id)
                            ? `Remove from favorites`
                            : `Add to favorites`
                        }
                        className=" shrink-0 p-1 text-gray-400 transition hover:text-pink-700"
                      >
                        <Heart size={19}
                          fill={
                            favorties.includes(track.id)
                              ? 'currentColor'
                              : 'none'
                          }
                          className={
                            favorties.includes(track.id)
                              ? 'text-pink-400'
                              : ' '
                          } />
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-violet-300">
                      {track.category}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Persistent player bar */}
      <footer className="fixed  inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#111019]/95 px-4 py-4 backdrop-blur-xl md:px-8">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 md:max-w-xs">
            <img
              src={currenttrack.cover}
              alt=""
              className="h-12 w-12 rounded-lg object-cover"
            />
            <div className="min-w-0">
              <p className=" truncate text-sm font-semibold">
                {currenttrack.title}
              </p>
              <p className=" truncate text-shadow-xs text-gray-400">
                {currenttrack.artist}
              </p>
            </div>
            <button
              onClick={() => toggleFavorite(currenttrack.id)}
              aria-label="Toggle current track favorite"
              className=" hidden text-gray-400 hover:text-pink-700 text-sm">
              <Heart
                size={19}
                fill={
                  favorties.includes(currenttrack.id)
                    ? 'currentColor'
                    : 'none'
                }
                className={
                  favorties.includes(currenttrack.id)
                    ? 'text-pink-700'
                    : ''
                } />
            </button>
          </div>
          <div className="flex flex-1 flex-col items-center gap-2">
            <div className=" flex items-center gap-4 md:gap-6">
              <button
                aria-label="Shuffle"
                className="hidden text-gray-400 hover:text-violet-300 sm:block"
              >
                <Shuffle size={17} />
              </button>
              <button
                onClick={priviousTrack}
                aria-label="Privious Track"
                className="text-gray-300 hover:text-white">
                <SkipBack size={20}
                  fill="currentColor" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105">
                {isPlaying ? (
                  <Pause size={20}
                    fill="currentColor" />
                ) : (
                  <Play size={20}
                    fill="currentColor" />
                )}
              </button>
              <button
                onClick={nextTrack}
                aria-label="nextTrack"
                className="text-gray-300 hover:text-white">
                <SkipForward size={20}
                  fill="currentColor" />
              </button>
              <button
                aria-label="Repeat"
                className="hidden text-gray-400 hover:text-violet-300 sm:block">
                <Repeat size={17} />
              </button>
            </div>
            <div className="flex w-full max-w-md items-center gap-3">
              <span className="text-[10px] text-gray-500">0:00</span>
              <div className="h-1 flex-1 overflow-x-hidden rounded-full bg-white/10">
                <div className="h-full w-0 rounded-full bg-violet-400" />
              </div>
              <span className="text[10px] text-gray-300">0:00</span>
            </div>
          </div>
          <div className=" hidden flex-1 items-center justify-end gap-3 md:flex">
            <MoreHorizontal size={20}
              className=" text-gray-400" />
            <Volume2 size={19}
              className=" text-gray-400" />
            <div className=" h-1 w-20 rounded-full bg-violet-400" />
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App