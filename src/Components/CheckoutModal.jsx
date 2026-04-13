import React, { useState } from "react";

function CheckoutModal({ cart, total, setCart, setTotal }) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const placeOrder = () => {

    const order = {
      customer: { name, phone, address },
      items: cart,
      total
    };

    localStorage.setItem(
      "orderDetails",
      JSON.stringify(order)
    );

    setCart([]);
    setTotal(0);
    alert("Order Placed Successfully!");
  };

  return (
    <div
      className="modal fade"
      id="checkoutModal"
      tabIndex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content p-3">

          <h5>Checkout</h5>

          <input
            className="form-control mb-2"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Phone"
            onChange={(e) => setPhone(e.target.value)}
          />

          <textarea
            className="form-control mb-2"
            placeholder="Address"
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>

          <button
            className="btn btn-success"
            onClick={placeOrder}
          >
            Place Order
          </button>

        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
