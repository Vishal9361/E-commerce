import './App.css';
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Landing from "./Components/Landing";
import Shop from "./Components/Shop";
import About from "./Components/About";
import Contact from "./Components/Contact";
import CartModal from "./Components/CartModal";
import CheckoutModal from "./Components/CheckoutModal";
import Orders from "./Components/Orders";
import SignIn from "./Components/SignIn";

function HomePage({ cart, total, addToCart, removeItem, setCart, setTotal }) {
  return (
    <>
      <Navbar cartCount={cart.length} />
      <Landing />
      <Shop addToCart={addToCart} />
      <About />
      <Contact />

      <CartModal cart={cart} total={total} removeItem={removeItem} />

      <CheckoutModal
        cart={cart}
        total={total}
        setCart={setCart}
        setTotal={setTotal}
      />
    </>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (name, price) => {
    setCart((prev) => [...prev, { name, price }]);
    setTotal((prev) => prev + price);
  };

  const removeItem = (index) => {
    setCart((prev) => {
      const item = prev[index];
      if (!item) return prev;
      setTotal((t) => t - item.price);
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
        cart={cart}
        total={total}
            addToCart={addToCart}
        removeItem={removeItem}
        setCart={setCart}
        setTotal={setTotal}
          />
        }
      />
      <Route path="/orders" element={<Orders />} />
      <Route path="/signin" element={<SignIn />} />
    </Routes>
  );
}

export default App;
