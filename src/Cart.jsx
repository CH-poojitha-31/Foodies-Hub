import React, { useState } from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";



function Cart() {
    let dispatch = useDispatch();
  let cartItems = useSelector(globalState => globalState.cart);
  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);

	  const [customerEmail, setCustomerEmail] = useState("");
    const templateParams = {
    order_id: "ORDER123",
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      shipping: 50,
      tax: 100,
      total: totalAmount.toFixed(2),
    },
    email: customerEmail,
  };

 let handleCheckout = () => {
    emailjs.send(
        "service_ervcqyh",
        "template_vs3lzie",
        templateParams,
        "kNKU9mqbx5bC7iOxB",
      )
      .then(() => {alert("✅ Email sent successfully");})
     .catch((error) => {alert("❌ Email sending failed:", error);});
  };

  return (
    <div className="cart-page">
     <ToastContainer position="top-right" autoClose={3000} />
     <button
  onClick={() => {dispatch(clearCart());toast.error(`Clear Cart ...`);

  }}
>
  Clear Cart
</button>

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
                    
                  </div>
                </div>

                <div className="cart-item-actions">
                  <h3>₹{item.price * item.quantity}</h3>
                  <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
              <button onClick={() => {dispatch(incrementCart(item));toast.success(`Product ${item.name} Increment to cart successfully!`);}}>  
                +
              </button>
              <button onClick={() => {dispatch(decrementCart(item));toast.error(`Product ${item.name} Decrement to cart successfully!`);}}>  
                -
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

           <h2>The total Amount {totalAmount} </h2>
      <QRCode value = {`upi://pay?pa=9618006059@ibl&pn=PoojithaStore&am=${totalAmount.toFixed(2)}&cu=INR`} />
          

          <div className="cart-security">
            🔒 Safe & Secure Checkout
          </div>
          <div>
        <label> 📧 Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"/>
           <button onClick={handleCheckout}>✅ Checkout & Send Email</button>

      </div>

        </div>

      </div>

      

    </div>
  );
}

export default Cart;