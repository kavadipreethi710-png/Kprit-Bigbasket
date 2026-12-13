import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "./cartSlice.js";

import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity
} from "./cartSlice.js";

import { toast } from "react-toastify";
import "./Cart.css";

function Cart() {

  const cartItems = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleRemove = (index) => {
    dispatch(removeFromCart(index));
    toast.error("Product removed from cart!");
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.warn("Cart cleared successfully!");
  };

  const handleCheckout = () => {
    toast.info("Checkout feature coming soon!");
  };

  return (
    <div className="cart-page">

      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some fresh products to your basket.</p>
        </div>

      ) : (

        <>

          <div className="cart-container">

            {cartItems.map((item, index) => (

              <div className="cart-item" key={index}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <p>Weight: {item.weight}</p>

                  <div className="quantity-control">

                    <button
                      onClick={() => dispatch(decreaseQuantity(index))}
                    >
                      −
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(index))}
                    >
                      +
                    </button>

                  </div>

                  <h4>
                    Subtotal: ₹{Number(item.price) * (item.quantity || 1)}
                  </h4>

                </div>

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(index)}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Cart Summary</h2>

            <p>Total Items: {totalItems}</p>

            <h2>Total Price: ₹{totalPrice}</h2>

            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>

            <button
              className="checkout-btn"
              onClick={() => navigate("/order")}
            >
              PLACE YOUR ORDER
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;