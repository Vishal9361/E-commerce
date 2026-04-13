import React from "react";

function CartModal({ cart, total, removeItem }) {
  return (
    <div
      className="modal fade"
      id="cartModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content p-3">

          <h5>Your Cart</h5>

          <ul className="list-group">
            {cart.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
              >
                {item.name} - ₹{item.price}
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeItem(index)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h6 className="text-end mt-3">
            Total: ₹{total}
          </h6>

          <button
            className="btn btn-success mt-3"
            data-bs-toggle="modal"
            data-bs-target="#checkoutModal"
          >
            Checkout
          </button>

        </div>
      </div>
    </div>
  );
}

export default CartModal;
