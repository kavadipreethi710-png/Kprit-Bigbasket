import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "./cartSlice.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addToCart } from "./cartSlice.js";
import "./Order.css";

function Order() {
  const cartItems = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    house: "",
    city: "",
    pincode: ""
  });

  const [payment, setPayment] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * (item.quantity || 1),
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (
      !address.name.trim() ||
      !address.phone ||
      !address.house.trim() ||
      !address.city.trim() ||
      !address.pincode
    ) {
      toast.error("Please enter complete delivery address!");
      return;
    }

    if (!/^[0-9]{10}$/.test(address.phone)) {
      toast.error("Enter a valid 10-digit mobile number!");
      return;
    }

    if (!/^[0-9]{6}$/.test(address.pincode)) {
      toast.error("Enter a valid 6-digit pincode!");
      return;
    }

    setOrderPlaced(true);
    dispatch(clearCart());
    toast.success("Order placed successfully!");
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <h2>Thank You for Shopping with BigBasket!</h2>
        <p>Your order has been confirmed.</p>

        <button onClick={() => navigate("/home")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="order-page">

      <h1>📦 Place Your Order</h1>

      {cartItems.length === 0 ? (
        <div className="order-empty">
          <h2>Your cart is empty!</h2>
          <p>Please add products before placing your order.</p>
          <button onClick={() => navigate("/home")}>
            Shop Now
          </button>
        </div>
      ) : (

        <div className="order-container">

          <div className="order-form">

            <h2>📍 Delivery Address</h2>

            <form onSubmit={handlePlaceOrder}>

              <input
                type="text"
                placeholder="Full Name"
                value={address.name}
                onChange={(e) =>
                  setAddress({ ...address, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                maxLength="10"
                value={address.phone}
                onChange={(e) =>
                  setAddress({
                    ...address,
                    phone: e.target.value.replace(/\D/g, "")
                  })
                }
              />

              <input
                type="text"
                placeholder="House No / Street Address"
                value={address.house}
                onChange={(e) =>
                  setAddress({ ...address, house: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="City"
                value={address.city}
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="6-Digit Pincode"
                maxLength="6"
                value={address.pincode}
                onChange={(e) =>
                  setAddress({
                    ...address,
                    pincode: e.target.value.replace(/\D/g, "")
                  })
                }
              />

              <h2>💳 Payment Method</h2>

              <label className="order-payment">
                <input
                  type="radio"
                  value="Cash on Delivery"
                  checked={payment === "Cash on Delivery"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                Cash on Delivery
              </label>

              <label className="order-payment">
                <input
                  type="radio"
                  value="UPI"
                  checked={payment === "UPI"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                UPI (Demo Only)
              </label>

              <button type="submit" className="place-order-btn">
                CONFIRM ORDER
              </button>

            </form>

          </div>

          <div className="order-summary">

            <h2>🛒 Order Summary</h2>

            {cartItems.map((item, index) => (
              <div className="order-product" key={index}>

                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity || 1}</p>
                  <p>
                    ₹{Number(item.price) * (item.quantity || 1)}
                  </p>
                </div>

              </div>
            ))}

            <hr />

            <p>Total Items: {totalItems}</p>

            <h2>Total Amount: ₹{totalPrice}</h2>

            <p>Payment: {payment}</p>

          </div>

        </div>
      )}

    </div>
  );
}

export default Order;