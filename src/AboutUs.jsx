import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Header */}
      <div className="about-banner">
        <h1>About Our Restaurant</h1>
        <p>Delicious Food, Wonderful Memories!</p>
      </div>

      {/* About Restaurant */}
      <div className="about-main">

        <div className="about-img">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
            alt="Restaurant"
          />
        </div>

        <div className="about-content">
          <h2>Welcome to Foodie's Hub</h2>
          <h3>Where Every Bite Tells a Story!</h3>

          <p>
            Welcome to Foodie's Hub, your favorite destination for
            delicious and freshly prepared food. We bring you a
            wonderful collection of vegetarian and non-vegetarian
            dishes prepared with fresh ingredients.
          </p>

          <p>
            Our goal is to provide tasty food, excellent quality,
            affordable prices, and fast delivery. We believe that
            good food makes every moment special.
          </p>
        </div>

      </div>

      {/* Statistics */}
      <div className="about-stats">

        <div className="stat-box">
          <h2>20+</h2>
          <p>Food Varieties</p>
        </div>

        <div className="stat-box">
          <h2>500+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-box">
          <h2>10+</h2>
          <p>Expert Chefs</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Quality Food</p>
        </div>

      </div>

      {/* Mission and Vision */}
      <div className="about-mission">

        <div className="mission-box">
          <h2>🎯 Our Mission</h2>
          <p>
            To serve delicious, fresh, hygienic, and affordable food
            while providing excellent customer service.
          </p>
        </div>

        <div className="mission-box">
          <h2>🌟 Our Vision</h2>
          <p>
            To become a trusted food ordering destination by
            delivering quality food and happiness to everyone.
          </p>
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="about-choose">

        <h1>Why Choose Us?</h1>

        <div className="choose-items">

          <div className="choose-box">
            <h2>🥗</h2>
            <h3>Fresh Food</h3>
            <p>We prepare food using fresh and quality ingredients.</p>
          </div>

          <div className="choose-box">
            <h2>👨‍🍳</h2>
            <h3>Best Chefs</h3>
            <p>Our experienced chefs prepare food with love and care.</p>
          </div>

          <div className="choose-box">
            <h2>🚚</h2>
            <h3>Fast Delivery</h3>
            <p>Enjoy your favorite food delivered to your doorstep.</p>
          </div>

          <div className="choose-box">
            <h2>💯</h2>
            <h3>Best Quality</h3>
            <p>We always focus on taste, quality, and customer satisfaction.</p>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="about-footer">
        <h2>Thank You for Choosing Foodie's Hub!</h2>
        <p>Good Food | Great Taste | Happy Customers</p>
        <p>Contact: foodieshub@gmail.com</p>
      </div>

    </div>
  );
}

export default AboutUs;