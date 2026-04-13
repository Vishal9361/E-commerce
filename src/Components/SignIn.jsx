import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const saveData = () => {
    if (!username) {
      alert("Please enter username");
      return;
    }

    localStorage.setItem("username", username);
    navigate("/"); // redirect to home page
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#396e5a" }}
      >
        <div className="container-fluid">
          <a className="navbar-brand fs-2 fw-bold text-white" href="/">
            Pvp Furniture<span className="text-secondary">.</span>
          </a>

          <ul className="navbar-nav ms-auto me-5">
            <li className="nav-item">
              <a className="nav-link active text-white fs-2" href="/">
                <i className="bi bi-house"></i>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* SIGN IN FORM */}
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          padding: "60px 0px 75px 0px",
          backgroundImage:
            "url(https://i.pinimg.com/736x/a8/46/ab/a846ab085e18aaf5c024655ee3e2a5ee.jpg)",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          minHeight: "90vh",
        }}
      >
        <form
          className="p-5"
          style={{
            width: "478px",
            color: "#396e5a",
            boxShadow: "1px 4px 2px #396e5a",
            borderRadius: "5px",
            backgroundColor: "white",
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <h1 className="fw-bold">Sign In</h1>

          <input
            type="text"
            placeholder="Enter Username"
            className="form-control w-75 mt-4"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control w-75 mt-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            className="btn w-75 text-white mt-4"
            style={{ backgroundColor: "#396e5a" }}
            onClick={saveData}
          >
            Sign In
          </button>

          <br />

          <input type="checkbox" className="mt-3" />
          <label className="ms-2">Remember me</label>
        </form>
      </div>
    </>
  );
}

export default SignIn;