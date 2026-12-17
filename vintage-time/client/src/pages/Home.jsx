import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_URL, useStore } from "../context/StoreContext.jsx";

const BRANDS = ["All", "Casio", "Seiko", "Roamer", "Timex", "Camy", "Zeenat", "Zenith"];

export default function Home() {
  const [watches, setWatches] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    const fetchWatches = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`${API_URL}/watches`, {
          params: { brand: selectedBrand, search }
        });
        setWatches(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchWatches();
  }, [selectedBrand, search]);

  return (
    <div className="container">
      <div className="hero">
        <h1>Timeless Mechanical & Retro Horology</h1>
        <p>
          Curated vintage timepieces from Casio, Seiko, Roamer, Timex, Camy, Zeenat & Zenith.
        </p>
      </div>

      <div className="filters">
        {BRANDS.map((brand) => (
          <button
            key={brand}
            className={`filter-btn ${selectedBrand === brand ? "active" : ""}`}
            onClick={() => setSelectedBrand(brand)}
          >
            {brand}
          </button>
        ))}
        <input
          type="text"
          className="search-input"
          placeholder="Search vintage watch..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading collection...</p>
      ) : watches.length === 0 ? (
        <p>No watches found. Run `npm run seed` in the server folder to add sample watches.</p>
      ) : (
        <div className="grid">
          {watches.map((watch) => (
            <div key={watch._id} className="card">
              <img src={watch.image} alt={watch.name} />
              <div className="card-body">
                <span className="badge">
                  {watch.brand} • {watch.era}
                </span>
                <h3>{watch.name}</h3>
                <p style={{ fontSize: "0.88rem", color: "#b8aa96", marginTop: "4px" }}>
                  {watch.movement} • {watch.condition}
                </p>
                <div className="price">PKR {watch.price.toLocaleString()}</div>
                <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
                  <Link to={`/watch/${watch._id}`} className="btn-outline" style={{ flex: 1, textAlign: "center" }}>
                    Details
                  </Link>
                  <button
                    className="btn"
                    style={{ flex: 1 }}
                    onClick={() => addToCart(watch)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
