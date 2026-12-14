
import { useState } from "react";

interface YouTubeSong {
  videoId: string;
  title: string;
  artist: string;
  thumbnail: string;
}

interface YouTubeSearchProps {
  onSelectSong: (song: YouTubeSong) => void;
}

function YouTubeSearch({ onSelectSong }: YouTubeSearchProps) {
  const [search, setSearch] = useState("");
  const [songs, setSongs] = useState<YouTubeSong[]>([]);
  const [loading, setLoading] = useState(false);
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

      setSongs(data.songs || []);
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
      <div className="flex gap-2 rounded-xl border border-white/10 bg-white/5 p-2">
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
          type="button"
          onClick={searchYouTube}
          className="rounded-lg bg-violet-500 px-4 py-2"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="mt-4 text-red-400">{error}</p>}

      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
        {songs.map((song) => (
          <div
            key={song.videoId}
            onClick={() => onSelectSong(song)}
            className="cursor-pointer rounded-xl bg-white/5 p-3 hover:bg-white/10"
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
