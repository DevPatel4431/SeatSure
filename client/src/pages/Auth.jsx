import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api.js";

// login and register form
export default function Auth({ mode, setUser }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  // update field
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // submit form
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const body = isRegister ? form : { email: form.email, password: form.password };
      const { data } = await api.post(`/auth/${mode}`, body);
      // save session
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form className="flex flex-col gap-4 max-w-sm" onSubmit={submit}>
      <h2 className="text-2xl font-bold">{isRegister ? "Register" : "Login"}</h2>
      {isRegister && (
        <input className="input" name="name" placeholder="Name" value={form.name} onChange={change} />
      )}
      <input className="input" name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
      <input className="input" name="password" type="password" placeholder="Password" value={form.password} onChange={change} />
      {error && <p className="text-rose-600">{error}</p>}
      <button className="btn" type="submit">{isRegister ? "Register" : "Login"}</button>
      <p className="text-gray-500">
        {isRegister ? (
          <>Already have an account? <Link to="/login" className="hover:text-rose-600">Login</Link>
          </>
        ) : (
          <>New user? <Link to="/register" className="hover:text-rose-600">Register</Link>
          </>
        )}
      </p>
    </form>
  );
}
