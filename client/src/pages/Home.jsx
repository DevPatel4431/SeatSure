import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";

// movie grid
export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // get all movies
  useEffect(() => {
    api.get("/movies")
      .then((res) => setMovies(res.data))
      .catch(() => setError("Failed to load movies"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Now Showing</h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {movies.map((m) => (
          <Link key={m._id} to={`/movies/${m._id}`} className="card">
            <img src={m.poster} alt={m.title} className="w-full rounded-md" />
            <h2 className="font-bold mt-2">{m.title}</h2>
            <p className="text-gray-500">{m.genre}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
