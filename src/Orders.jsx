import "./Orders.css";

function Orders() {
  const orders = [
    {
      id: "FH10245",
      name: "Hyderabadi Chicken Biryani",
      description: "Authentic dum biryani with raita and salan",
      price: 299,
      quantity: 1,
      date: "07 Dec 2026",
      time: "01:30 PM",
      status: "Delivered",
      payment: "UPI Payment",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"
    },
    {
      id: "FH10246",
      name: "Special Cheese Pizza",
      description: "Loaded cheese, fresh vegetables and herbs",
      price: 399,
      quantity: 1,
      date: "06 Dec 2026",
      time: "08:15 PM",
      status: "On the Way",
      payment: "Cash on Delivery",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "FH10247",
      name: "Chocolate Truffle Cake",
      description: "Rich chocolate cake with creamy ganache",
      price: 250,
      quantity: 1,
      date: "05 Dec 2026",
      time: "05:45 PM",
      status: "Preparing",
      payment: "UPI Payment",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "FH10248",
      name: "Crispy Chicken Burger",
      description: "Crispy chicken patty with cheese and sauces",
      price: 199,
      quantity: 2,
      date: "04 Dec 2026",
      time: "02:20 PM",
      status: "Delivered",
      payment: "Paid Online",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "FH10249",
      name: "Strawberry Ice Cream",
      description: "Creamy strawberry ice cream with toppings",
      price: 149,
      quantity: 1,
      date: "03 Dec 2026",
      time: "04:00 PM",
      status: "Cancelled",
      payment: "Refund Initiated",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85"
    }
  ];

  return (
    <div className="orders-page">

      {/* Header */}
      <div className="orders-header">
        <div>
          <p className="small-heading">FOODIE'S HUB / ACCOUNT</p>
          <h1>My Orders <span>🍽️</span></h1>
          <p className="header-description">
            Delicious moments, delivered to your doorstep.
          </p>
        </div>

        <div className="header-decoration">🛵</div>
      </div>

      {/* Summary Cards */}
      <div className="order-stats">

        <div className="stat-card">
          <div className="stat-icon purple">📦</div>
          <div>
            <h2>05</h2>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <h2>02</h2>
            <p>Delivered</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">🛵</div>
          <div>
            <h2>01</h2>
            <p>On the Way</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">👨‍🍳</div>
          <div>
            <h2>01</h2>
            <p>Preparing</p>
          </div>
        </div>

      </div>

      {/* Order List Heading */}
      <div className="order-section-heading">
        <div>
          <h2>Your Recent Orders</h2>
          <p>All your favourite food orders in one place.</p>
        </div>
        <span className="orders-count">05 Orders</span>
      </div>

      {/* Order Cards */}
      <div className="orders-container">

        {orders.map((order) => (
          <div className="order-card" key={order.id}>

            <div className="food-image">
              <img
                src={order.image}
                alt={order.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/700x500/f5e6d3/8b1e1e?text=Food+Image";
                }}
              />
            </div>

            <div className="order-card-content">

              <div className="order-card-top">
                <div>
                  <p className="order-id">ORDER #{order.id}</p>
                  <h3>{order.name}</h3>
                  <p className="food-description">{order.description}</p>
                </div>

                <span className={`status-badge ${order.status.toLowerCase().replaceAll(" ", "-")}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-information">
                <div>
                  <span>📅</span>
                  {order.date}
                </div>

                <div>
                  <span>🕒</span>
                  {order.time}
                </div>

                <div>
                  <span>🍴</span>
                  Qty: {order.quantity}
                </div>
              </div>

              <div className="order-card-bottom">

                <div className="price-details">
                  <h2>₹{order.price * order.quantity}</h2>
                  <p>{order.payment}</p>
                </div>

                <div className="order-actions">

                  {order.status === "On the Way" && (
                    <button
                      className="track-button"
                      onClick={() => alert("Your food is on the way!")}
                    >
                      Track Order
                    </button>
                  )}

                  {order.status !== "Cancelled" && (
                    <button
                      className="reorder-button"
                      onClick={() => alert(order.name + " added to cart!")}
                    >
                      ↻ Reorder
                    </button>
                  )}

                  {order.status === "Cancelled" && (
                    <button
                      className="reorder-button"
                      onClick={() => alert("Order again: " + order.name)}
                    >
                      Order Again
                    </button>
                  )}

                </div>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Help Section */}
      <div className="order-help">
        <div className="help-icon">💬</div>
        <div className="help-content">
          <h3>Need help with your order?</h3>
          <p>Our customer support team is always ready to help you.</p>
        </div>
        <button onClick={() => alert("Welcome to Foodie's Hub Support!")}>
          Contact Us →
        </button>
      </div>

    </div>
  );
}

export default Orders;