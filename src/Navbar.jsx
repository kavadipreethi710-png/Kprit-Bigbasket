import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        bigbasket
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/veg">Vegetables</Link>
        <Link to="/fruits">Fruits</Link>
        <Link to="/nonveg">Non-Veg</Link>
        <Link to="/grocery">Grocery</Link>
        <Link to="/cart">Cart 🛒</Link>
        <Link to="/aboutus">About Us</Link>
      </div>

      <div className="user-menu">
        <button
          className="user-icon"
          onClick={() => setShowMenu(!showMenu)}
        >
          👤
        </button>

        {showMenu && (
          <div className="dropdown-menu">
            <Link to="/login" onClick={() => setShowMenu(false)}>
              Login
            </Link>

            <Link to="/register" onClick={() => setShowMenu(false)}>
              Register
            </Link>

            <Link to="/contactus" onClick={() => setShowMenu(false)}>
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;