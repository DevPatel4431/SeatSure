import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api.js";

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

// seat selection
export default function Seats() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // fetch show
  const fetchShow = () => {
    api.get(`/shows/${id}`)
      .then((res) => setShow(res.data))
      .catch(() => setError("Failed to load show"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchShow(); }, [id]);

  // toggle seat
  const toggle = (seat) => setSelected((prev) =>
    prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
  );

  // confirm booking
  const confirm = async () => {
    setError("");
    setMessage("");
    try {
      await api.post("/bookings", { showId: id, seats: selected });
      setMessage("Booking confirmed");
      setSelected([]);
      fetchShow();
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error && !show) return <p className="text-rose-600">{error}</p>;
  if (!show) return null;

  return (
    <>
      <h1 className="text-2xl font-bold mb-2">{show.movie?.title}</h1>
      <p className="text-gray-500 mb-4">{show.theatre} • {show.date} at {show.time} • ₹{show.price}/seat</p>
      <div className="bg-gray-300 text-center text-sm rounded-md py-1 mb-4">Screen</div>
      <div className="flex flex-col items-center mb-4">
        {ROWS.map((r) => (
          <div key={r} className="flex gap-2 mb-2">
            {COLS.map((c) => {
              const seat = `${r}${c}`;
              const booked = show.bookedSeats?.includes(seat);
              const sel = selected.includes(seat);
              return (
                <button
                  key={seat}
                  disabled={booked}
                  onClick={() => toggle(seat)}
                  className={`w-10 h-10 border border-gray-200 rounded-md ${
                    booked ? "bg-gray-300 cursor-not-allowed" : sel ? "bg-rose-600 text-white" : "bg-white"
                  }`}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="card flex justify-between items-center">
        <div>
          <p>Seats: <span className="font-bold">{selected.join(", ") || "None"}</span></p>
          <p className="text-gray-500">Total: ₹{selected.length * show.price}</p>
        </div>
        <button className="btn" disabled={!selected.length} onClick={confirm}>Confirm</button>
      </div>
      {message && <p className="font-bold mt-4">{message}</p>}
      {error && <p className="text-rose-600 mt-4">{error}</p>}
    </>
  );
}

