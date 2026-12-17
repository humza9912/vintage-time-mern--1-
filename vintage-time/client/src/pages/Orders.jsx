import React, { useEffect, useState } from "react";
import { useStore } from "../context/StoreContext.jsx";

export default function Orders() {
  const { authAxios } = useStore();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    authAxios.get("/orders/my").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="container">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p style={{ marginTop: "14px" }}>You haven't placed any orders yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Watches</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(-6).toUpperCase()}</td>
                <td>{order.items.map((i) => `${i.name} (x${i.qty})`).join(", ")}</td>
                <td>PKR {order.totalPrice.toLocaleString()}</td>
                <td><span className="badge">{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
