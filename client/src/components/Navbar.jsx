import { Link, useNavigate } from "react-router-dom";

// navbar
export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  // logout
  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-rose-600 font-bold text-xl">SeatSure</Link>
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/bookings" className="hover:text-rose-600">My Bookings</Link>
              <span className="text-gray-500">{user.name}</span>
              <button className="btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-rose-600">Login</Link>
              <Link to="/register" className="hover:text-rose-600">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
