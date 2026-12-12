import React from 'react'
import './AboutUs.css'

function AboutUs() {

  return (
    <div className="about-page">

      {/* Header */}
      <header className="about-header">
        
        
      </header>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>Freshness Delivered to Your Doorstep</h1>
          <p>
            Your trusted online grocery shopping destination.
            We bring fresh fruits, vegetables and daily essentials
            directly to your home.
          </p>
          <button>Explore Our Store</button>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <h2>Who We Are</h2>
        <p>
          Welcome to BigBasket-inspired Grocery Store!
          We believe that grocery shopping should be simple,
          convenient and affordable. Our platform helps customers
          purchase fresh vegetables, fruits, dairy products,
          groceries and non-vegetarian products from one place.
        </p>
        <p>
          Our goal is to provide quality products, competitive
          prices and a convenient shopping experience for everyone.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="about-mission">

        <div className="mission-card">
          <div className="about-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make everyday grocery shopping easy by delivering
            fresh and quality products at affordable prices.
          </p>
        </div>

        <div className="mission-card">
          <div className="about-icon">🌟</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted online grocery shopping platform
            by providing excellent customer service and quality.
          </p>
        </div>

        <div className="mission-card">
          <div className="about-icon">❤️</div>
          <h2>Our Values</h2>
          <p>
            Quality, freshness, customer satisfaction,
            transparency and trust are our main values.
          </p>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="about-choose">

        <h2>Why Choose Us?</h2>

        <div className="choose-container">

          <div className="choose-card">
            <h3>🥬 Fresh Products</h3>
            <p>Fresh fruits and vegetables for your family.</p>
          </div>

          <div className="choose-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Convenient delivery directly to your doorstep.</p>
          </div>

          <div className="choose-card">
            <h3>💰 Best Prices</h3>
            <p>Affordable prices on everyday grocery products.</p>
          </div>

          <div className="choose-card">
            <h3>🛒 Easy Shopping</h3>
            <p>Simple and convenient online shopping experience.</p>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="about-stats">

        <div>
          <h2>20+</h2>
          <p>Vegetable Products</p>
        </div>

        <div>
          <h2>20+</h2>
          <p>Non-Veg Products</p>
        </div>

        <div>
          <h2>100%</h2>
          <p>Customer Focus</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Online Shopping</p>
        </div>

      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>big<span>basket</span></h2>
        <p>Your everyday grocery shopping destination.</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default AboutUs