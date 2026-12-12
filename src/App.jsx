import React, { useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Grocery from "./Grocery";
import Fruits from "./Fruits";
import Order from "./Order";
import Login from "./Login";
import Register from "./Register";
import ContactUs from "./ContactUs";

import "./App.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const cartItems = useSelector(state => state.cart);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <BrowserRouter>

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        theme="colored"
      />

      <nav className="navbar">

        <div className="logo">
          big<span>basket</span>
        </div>

        <div className="menu-links">

          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">NonVeg</Link>
          <Link to="/fruits">Fruits</Link>
          <Link to="/grocery">Grocery</Link>
          <Link to="/order">Order</Link>
          <Link to="/aboutus">About Us</Link>

          <Link to="/cart" className="cart-link">
            🛒 Cart
            <span className="cart-count">
              {cartItems.length}
            </span>
          </Link>

          {/* USER PROFILE ICON */}
          <div className="user-menu">

            <button
              className="user-icon"
              onClick={() => setShowMenu(!showMenu)}
            >
              👤
            </button>

            {showMenu && (
              <div className="dropdown-menu">

                <Link
                  to="/login"
                  onClick={() => setShowMenu(false)}
                >
                  🔐 Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setShowMenu(false)}
                >
                  📝 Register
                </Link>

                <Link
                  to="/contactus"
                  onClick={() => setShowMenu(false)}
                >
                  📞 Contact Us
                </Link>

              </div>
            )}

          </div>

        </div>

      </nav>

      <div className="page-content">

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/grocery" element={<Grocery />} />
          <Route path="/fruits" element={<Fruits />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contactus" element={<ContactUs />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;