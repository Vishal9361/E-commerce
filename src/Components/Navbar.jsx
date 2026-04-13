import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-dark app-navbar px-4 fixed-top shadow-sm">
      <h3 className="text-white m-0 fw-bold">Pvp Furniture</h3>

      <div className="d-flex align-items-center gap-3">
        <a className="nav-link active text-white mt-1 nav-animated-link" aria-current="page" href="#Home">
          Home
        </a>
        <a className="nav-link text-white mt-1 nav-animated-link" href="#shop">
          Shop
        </a>
        <a className="nav-link text-white mt-1 nav-animated-link" href="#about">
          About us
        </a>
        <a className="nav-link text-white mt-1 nav-animated-link" href="#contact">
          Contact
        </a>
        <Link className="nav-link text-white mt-1 nav-animated-link" to="/orders">
          Orders
        </Link>

        <Link className="nav-link" to="/signin">
          <i className="bi bi-person text-white fw-medium fs-4 me-1"></i>
        </Link>

        <button className="btn landing-btn-secondary cart-btn" data-bs-toggle="modal" data-bs-target="#cartModal">
          Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
