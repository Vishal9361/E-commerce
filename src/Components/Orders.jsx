import React, { useEffect, useState } from "react";

function Orders() {
  const [userName, setUserName] = useState("");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    let storedOrder = null;
    try {
      const raw = localStorage.getItem("orderDetails");
      if (raw) storedOrder = JSON.parse(raw);
    } catch {
      storedOrder = null;
    }

    if (storedUser) {
      setUserName(storedUser);
    }

    if (storedOrder) {
      setOrder(storedOrder);
    }
  }, []);

  if (!order) {
    return (
      <div className="container my-5">
        <h2 className="fw-bold">No Orders Found</h2>
      </div>
    );
  }

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#396e5a" }}
      >
        <div className="container-fluid">
          <a className="navbar-brand fs-3 fw-bold text-white" href="/">
            Pvp Furniture<span className="text-secondary">.</span>
          </a>
          <span className="text-white fs-5">
            HI! {userName}
          </span>
        </div>
      </nav>

      {/* ORDERS */}
      <div className="container my-5">
        <h2 className="fw-bold mb-4">My Orders</h2>

        <div className="card shadow p-4">
          <h5>Customer Details</h5>
          <p>
            <b>Name:</b> {order.customer.name} <br />
            <b>Phone:</b> {order.customer.phone} <br />
            <b>Address:</b> {order.customer.address}
          </p>

          <hr />

          <h5>Ordered Items</h5>
          <ul className="list-group mb-3">
            {order.items.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
              >
                {item.name}
                <span>₹{item.price}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-end">
            Total: ₹{order.total}
          </h4>
        </div>
      </div>
    </>
  );
}

export default Orders;