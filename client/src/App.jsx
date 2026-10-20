import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Auth from "./pages/Auth.jsx";
import Home from "./pages/Home.jsx";
import Movie from "./pages/Movie.jsx";
import Seats from "./pages/Seats.jsx";
import MyBookings from "./pages/MyBookings.jsx";

// user state
export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <div className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies/:id" element={<Movie />} />
          <Route path="/shows/:id" element={user ? <Seats /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Auth mode="login" setUser={setUser} />} />
          <Route path="/register" element={<Auth mode="register" setUser={setUser} />} />
          <Route path="/bookings" element={user ? <MyBookings /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}
