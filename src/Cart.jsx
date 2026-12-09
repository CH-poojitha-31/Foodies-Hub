import React, { useState } from "react";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Hyderabadi Chicken Biryani",
      category: "Non-Veg Special",
      price: 249,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"
    },
    {
      id: 2,
      name: "Cheese Pizza",
      category: "Italian Special",
      price: 299,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
    },
    {
      id: 3,
      name: "Chocolate Cake",
      category: "Dessert",
      price: 179,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
    }
  ]);

  const increaseQuantity = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>🛒 My Shopping Cart</h1>
        <p>Your favourite food is waiting for you!</p>
      </div>

      <div className="cart-container">

        {/* CART ITEMS */}

        <div className="cart-items-section">

          <div className="cart-title">
            <h2>Cart Items</h2>
            <span>{cartItems.length} Items</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div>🛒</div>
              <h2>Your Cart is Empty!</h2>
              <p>Add some delicious food to get started.</p>
              <a href="/veg">Explore Menu</a>
            </div>
          ) : (
            cartItems.map(item => (
              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-food-image"
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <h4>₹{item.price}</h4>

                  <div className="quantity-control">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.id)}
                  >
                    🗑 Remove
                  </button>
                </div>

              </div>
            ))
          )}

          <a href="/home" className="continue-shopping">
            ← Continue Shopping
          </a>

        </div>

        {/* ORDER SUMMARY */}

        <div className="order-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>

          <div className="summary-row discount">
            <span>Discount</span>
            <span>₹0</span>
          </div>

          <div className="coupon-box">
            <input
              type="text"
              placeholder="Enter coupon code"
            />
            <button onClick={() => alert("Coupon feature coming soon!")}>
              Apply
            </button>
          </div>

          <div className="summary-total">
            <span>Total Amount</span>
            <h2>₹{total}</h2>
          </div>

          <button
            className="checkout-button"
            disabled={cartItems.length === 0}
            onClick={() => alert("Proceeding to checkout!")}
          >
            Proceed to Checkout →
          </button>

          <div className="cart-security">
            🔒 Safe & Secure Checkout
          </div>

        </div>

      </div>

      <div className="cart-benefits">
        <div>🚚 <span>Fast Delivery</span></div>
        <div>🥗 <span>Fresh Food</span></div>
        <div>💳 <span>Secure Payment</span></div>
        <div>❤️ <span>Made With Love</span></div>
      </div>

    </div>
  );
}

export default Cart;