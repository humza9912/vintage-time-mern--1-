import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { API_URL, useStore } from "../context/StoreContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { loginUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
      loginUser(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="form-box">
      <h2 style={{ marginBottom: "16px", color: "#d4af37" }}>Login to Vintage Time</h2>
      {error && <p style={{ color: "#ff6b6b", marginBottom: "10px" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn" style={{ width: "100%" }}>Login</button>
      </form>
      <p style={{ marginTop: "14px", fontSize: "0.9rem" }}>
        New collector? <Link to="/register" style={{ color: "#d4af37" }}>Create an account</Link>
      </p>
    </div>
  );
}
