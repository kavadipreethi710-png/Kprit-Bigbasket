import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-box">

        <h1>🛒 bigbasket</h1>
        <h2>Create Account</h2>
        <p>Join us and start shopping!</p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            pattern="[0-9]{10}"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <button type="submit">REGISTER</button>

        </form>

        <p className="login-text">
          Already have an account?{" "}
          <Link to="/login">Login Now</Link>
        </p>

        <Link to="/" className="register-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Register;