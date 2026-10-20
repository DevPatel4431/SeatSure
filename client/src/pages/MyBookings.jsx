import { useEffect, useState } from "react";
import api from "../api.js";

// user's bookings
export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch my bookings
  useEffect(() => {
    api.get("/bookings/mine")
      .then((res) => setBookings(res.data))
      .catch(() => setError("Failed to load bookings"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      {!bookings.length && <p className="text-gray-500">No bookings yet</p>}
      <div className="flex flex-col gap-4">
        {bookings.map((b) => (
          <div key={b._id} className="card">
            <h2 className="font-bold">{b.show?.movie?.title}</h2>
            <p className="text-gray-500">{b.show?.theatre} • {b.show?.date} at {b.show?.time}</p>
            <p>Seats: <span className="font-bold">{b.seats.join(", ")}</span></p>
            <p className="text-rose-600 font-bold">Total: ₹{b.total}</p>
          </div>
        ))}
      </div>
    </>
  );
}
