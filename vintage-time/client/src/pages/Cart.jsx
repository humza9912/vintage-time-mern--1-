import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";

export default function Cart() {
  const { cart, removeFromCart, clearCart, user, authAxios } = useStore();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: user?.name || "",
    phone: "",
    city: "Lahore",
    address: ""
  });
  const [message, setMessage] = useState("");

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      const items = cart.map((item) => ({
        watch: item._id,
        name: item.name,
        brand: item.brand,
        price: item.price,
        qty: item.qty
      }));
      await authAxios.post("/orders", {
        items,
        shippingAddress: shipping,
        totalPrice
      });
      clearCart();
      navigate("/orders");
    } catch (err) {
      setMessage(err.response?.data?.message || "Order failed");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: "center", paddingTop: "50px" }}>
        <h2>Your cart is empty</h2>
        <p style={{ margin: "12px 0 20px" }}>Explore our classic watch collection to add timepieces.</p>
        <Link to="/" className="btn">Browse Watches</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Shopping Cart & Checkout</h2>
      <table>
        <thead>
          <tr>
            <th>Watch</th>
            <th>Brand</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.brand}</td>
              <td>{item.qty}</td>
              <td>PKR {(item.price * item.qty).toLocaleString()}</td>
              <td>
                <button className="btn-danger" onClick={() => removeFromCart(item._id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "20px", color: "#d4af37" }}>
        Total Amount: PKR {totalPrice.toLocaleString()}
      </h3>

      <form className="form-box" style={{ marginLeft: 0 }} onSubmit={handleCheckout}>
        <h3 style={{ marginBottom: "14px" }}>Cash on Delivery Details</h3>
        {message && <p style={{ color: "#ff6b6b" }}>{message}</p>}
        <div className="form-group">
          <label>Full Name</label>
          <input
            required
            value={shipping.fullName}
            onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input
            required
            placeholder="03XX-XXXXXXX"
            value={shipping.phone}
            onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>City</label>
          <input
            required
            value={shipping.city}
            onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Complete Delivery Address</label>
          <textarea
            required
            rows="2"
            value={shipping.address}
            onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
          />
        </div>
        <button type="submit" className="btn" style={{ width: "100%" }}>
          {user ? "Place Order (Cash on Delivery)" : "Login to Place Order"}
        </button>
      </form>
    </div>
  );
}
