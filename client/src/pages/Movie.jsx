import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api.js";

// movie details and shows
export default function Movie() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch movie and shows
  useEffect(() => {
    Promise.all([api.get(`/movies/${id}`), api.get(`/movies/${id}/shows`)])
      .then(([movieRes, showsRes]) => {
        setMovie(movieRes.data);
        setShows(showsRes.data);
      })
      .catch(() => setError("Failed to load movie details"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!movie) return null;

  return (
    <>
      <div className="card flex gap-4 mb-4">
        <img src={movie.poster} alt={movie.title} className="w-36 rounded-md" />
        <div>
          <h1 className="text-2xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-500 mb-2">{movie.genre} • {movie.language} • {movie.duration} mins</p>
          <p>{movie.description}</p>
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-4">Shows</h2>
      <div className="flex flex-col gap-4">
        {shows.map((s) => (
          <Link key={s._id} to={`/shows/${s._id}`} className="card flex justify-between items-center">
            <div>
              <h3 className="font-bold">{s.theatre}</h3>
              <p className="text-gray-500">{s.date} at {s.time}</p>
            </div>
            <span className="font-bold text-rose-600">₹{s.price}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

