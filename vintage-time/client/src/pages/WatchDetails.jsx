import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { API_URL, useStore } from "../context/StoreContext.jsx";

export default function WatchDetails() {
  const { id } = useParams();
  const [watch, setWatch] = useState(null);
  const [error, setError] = useState("");
  const { addToCart } = useStore();

  useEffect(() => {
    let cancelled = false;
    setWatch(null);
    setError("");
    axios
      .get(`${API_URL}/watches/${id}`)
      .then((res) => {
        if (!cancelled) setWatch(res.data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err.response?.status === 404
            ? "This watch could not be found. It may have been sold or removed."
            : "We couldn't load this watch. Please try again."
        );
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <p role="alert" style={{ marginBottom: "16px" }}>{error}</p>
        <Link to="/" className="btn-outline">← Back to Catalog</Link>
      </div>
    );
  }

  if (!watch) return <div className="container">Loading watch details...</div>;

  return (
    <div className="container">
      <Link to="/" className="btn-outline">← Back to Catalog</Link>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "32px",
          marginTop: "24px",
          background: "#1b1713",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #332920"
        }}
      >
        <img
          src={watch.image}
          alt={watch.name}
          style={{ width: "100%", borderRadius: "10px", maxHeight: "380px", objectFit: "cover" }}
        />
        <div>
          <span className="badge">{watch.brand} • Era {watch.era}</span>
          <h1 style={{ margin: "10px 0" }}>{watch.name}</h1>
          <p style={{ color: "#cbbba6", marginBottom: "16px" }}>{watch.description}</p>
          <p><strong>Movement:</strong> {watch.movement}</p>
          <p><strong>Condition:</strong> {watch.condition}</p>
          <p><strong>Available Stock:</strong> {watch.stock}</p>
          <div className="price" style={{ fontSize: "1.5rem", margin: "18px 0" }}>
            PKR {watch.price.toLocaleString()}
          </div>
          <button className="btn" onClick={() => addToCart(watch)}>
            Add to Shopping Cart
          </button>
        </div>
      </div>
    </div>
  );
}
