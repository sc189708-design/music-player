
import { useState } from "react";

interface YouTubeSong {
  videoId: string;
  title: string;
  artist: string;
  thumbnail: string;
}

function YouTubeSearch() {
  const [search, setSearch] = useState("");
  const [songs, setSongs] = useState<YouTubeSong[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSong, setSelectedSong] = useState<YouTubeSong | null>(null);
  const [error, setError] = useState("");

  const searchYouTube = async () => {
    if (!search.trim()) {
      setSongs([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:4300/api/youtube/search?q=${encodeURIComponent(search)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed");
      }

      setSongs(data.songs);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mb-8">
      <div className="flex gap-2 rounded-xl border border-white/10 bg-white/5 p-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchYouTube();
          }}
          placeholder="Search songs or artists..."
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />

        <button
          onClick={searchYouTube}
          className="rounded-lg bg-violet-500 px-4 py-2"
        >
          Search
        </button>
      </div>

      {selectedSong && (
        <div className="mt-8 rounded-2xl bg-white/5 p-4">
          <h2 className="mb-3 text-lg font-bold">
            Now Playing: {selectedSong.title}
          </h2>

          <iframe
            key={selectedSong.videoId}
            width="100%"
            height="315"
            src={`https://www.youtube.com/embed/${selectedSong.videoId}`}
            title={selectedSong.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-xl"
          />
        </div>
      )}

      {loading && <p className="mt-4">Searching songs...</p>}

      {error && <p className="mt-4 text-red-400">{error}</p>}

      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
        {songs.map((song) => (
          <div
            key={song.videoId}
            onClick={() => {
              console.log("Clicked Song:", song);
              setSelectedSong(song);
            }}
            className="cursor-pointer rounded-xl bg-white/5 p-3"
          >
            <img
              src={song.thumbnail}
              alt={song.title}
              className="w-full rounded-lg"
            />

            <h3 className="mt-2 font-semibold">{song.title}</h3>
            <p className="text-sm text-gray-400">{song.artist}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default YouTubeSearch;
