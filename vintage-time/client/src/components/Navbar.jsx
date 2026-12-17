import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";

export default function Navbar() {
  const { user, logoutUser, cart } = useStore();
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ⌚ VINTAGE TIME
      </Link>
      <div className="nav-links">
        <Link to="/">Catalog</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
        {user ? (
          <>
            <Link to="/orders">My Orders</Link>
            {user.isAdmin && <Link to="/admin">Admin Panel</Link>}
            <button onClick={logoutUser} className="btn-outline">
              Logout ({user.name.split(" ")[0]})
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
