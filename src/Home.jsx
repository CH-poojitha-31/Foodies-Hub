import React from "react";
import "./Home.css";

function Home() {

  const popularFoods = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 220,
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"
    },
    {
      id: 2,
      name: "Paneer Butter Masala",
      price: 180,
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 3,
      name: "Chicken Tikka",
      price: 200,
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 4,
      name: "Veg Pizza",
      price: 250,
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    }
  ];

  const categories = [
    { name: "Breakfast", icon: "🍳" },
    { name: "Vegetarian", icon: "🥗" },
    { name: "Non-Vegetarian", icon: "🍗" },
    { name: "Pizza", icon: "🍕" },
    { name: "Burgers", icon: "🍔" },
    { name: "Desserts", icon: "🍰" }
  ];

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="home-hero">

        <div className="hero-content">
          <span className="hero-tag">Welcome to Foodie's Hub</span>

          <h1>
            Enjoy Delicious Food
            <br />
            <span>Delivered To Your Doorstep!</span>
          </h1>

          <p>
            Discover amazing flavors, fresh ingredients, and
            delicious meals prepared just for you.
          </p>

          <button className="hero-btn">
            Order Now →
          </button>
        </div>

      </section>

      {/* Categories */}
      <section className="category-section">

        <h2>Explore Our Categories</h2>
        <p className="section-subtitle">
          Choose your favorite food category
        </p>

        <div className="category-grid">

          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <span>{category.icon}</span>
              <h3>{category.name}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* Popular Foods */}
      <section className="popular-section">

        <h2>Our Popular Dishes</h2>
        <p className="section-subtitle">
          Taste the most loved dishes from our kitchen
        </p>

        <div className="popular-grid">

          {popularFoods.map((food) => (
            <div className="popular-card" key={food.id}>

              <img src={food.image} alt={food.name} />

              <div className="popular-details">

                <h3>{food.name}</h3>

                <div className="food-info">
                  <span>⭐ {food.rating}</span>
                  <span className="food-price">₹{food.price}</span>
                </div>

                <button className="food-btn">
                  Add to Cart
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Special Offer */}
      <section className="offer-section">

        <div className="offer-content">
          <h2>Special Food Offer!</h2>

          <h1>Get 20% OFF</h1>

          <p>
            Enjoy delicious meals with exciting discounts.
            Order your favorite food today!
          </p>

          <button className="offer-btn">
            Order Now
          </button>
        </div>

        <div className="offer-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
            alt="Special Food"
          />
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="home-features">

        <h2>Why Choose Foodie's Hub?</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h1>🥗</h1>
            <h3>Fresh Ingredients</h3>
            <p>Fresh and healthy ingredients in every meal.</p>
          </div>

          <div className="feature-card">
            <h1>👨‍🍳</h1>
            <h3>Expert Chefs</h3>
            <p>Delicious food prepared by experienced chefs.</p>
          </div>

          <div className="feature-card">
            <h1>🚚</h1>
            <h3>Fast Delivery</h3>
            <p>Your favorite food delivered to your doorstep.</p>
          </div>

          <div className="feature-card">
            <h1>❤️</h1>
            <h3>Best Service</h3>
            <p>Customer satisfaction is always our priority.</p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="home-footer">

        <h2>Foodie's Hub</h2>

        <p>Good Food | Great Taste | Happy Moments</p>

        <p>© 2026 Foodie's Hub. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default Home;