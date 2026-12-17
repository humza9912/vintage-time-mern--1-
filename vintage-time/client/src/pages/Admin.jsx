import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL, useStore } from "../context/StoreContext.jsx";

export default function Admin() {
  const { authAxios } = useStore();
  const [watches, setWatches] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({
    name: "",
    brand: "Seiko",
    era: "1975",
    movement: "Automatic",
    condition: "Collector Grade",
    price: "",
    stock: 1,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: ""
  });

  const loadData = async () => {
    const wRes = await axios.get(`${API_URL}/watches`);
    const oRes = await authAxios.get("/orders");
    setWatches(wRes.data);
    setOrders(oRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddWatch = async (e) => {
    e.preventDefault();
    await authAxios.post("/watches", { ...form, price: Number(form.price), stock: Number(form.stock) });
    setForm({ ...form, name: "", price: "", description: "" });
    loadData();
  };

  const handleDeleteWatch = async (id) => {
    await authAxios.delete(`/watches/${id}`);
    loadData();
  };

  const handleStatusChange = async (id, status) => {
    await authAxios.put(`/orders/${id}/status`, { status });
    loadData();
  };

  return (
    <div className="container">
      <h2>Admin Dashboard — Vintage Time</h2>

      <form className="form-box" style={{ maxWidth: "650px", marginLeft: 0 }} onSubmit={handleAddWatch}>
        <h3 style={{ marginBottom: "14px", color: "#d4af37" }}>Add New Vintage Watch</h3>
        <div className="form-group">
          <label>Watch Title</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Brand</label>
          <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}>
            {["Casio", "Seiko", "Roamer", "Timex", "Camy", "Zeenat", "Zenith"].map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Era / Year</label>
          <input required value={form.era} onChange={(e) => setForm({ ...form, era: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Movement</label>
          <input required value={form.movement} onChange={(e) => setForm({ ...form, movement: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Price (PKR)</label>
          <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Image URL</label>
          <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea required rows="2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button type="submit" className="btn">Add Watch to Store</button>
      </form>

      <h3 style={{ marginTop: "32px" }}>Manage Inventory ({watches.length})</h3>
      <table>
        <thead>
          <tr>
            <th>Watch</th>
            <th>Brand</th>
            <th>Era</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {watches.map((w) => (
            <tr key={w._id}>
              <td>{w.name}</td>
              <td>{w.brand}</td>
              <td>{w.era}</td>
              <td>PKR {w.price.toLocaleString()}</td>
              <td>
                <button className="btn-danger" onClick={() => handleDeleteWatch(w._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "32px" }}>Customer Orders ({orders.length})</h3>
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>City & Phone</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o.shippingAddress?.fullName}</td>
              <td>{o.shippingAddress?.city} ({o.shippingAddress?.phone})</td>
              <td>PKR {o.totalPrice.toLocaleString()}</td>
              <td>
                <select value={o.status} onChange={(e) => handleStatusChange(o._id, e.target.value)}>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
