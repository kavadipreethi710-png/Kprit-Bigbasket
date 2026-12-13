import React from 'react';
import './Home.css';

import { useDispatch } from 'react-redux';
import { addToCart } from './cartSlice.js';
import { toast } from 'react-toastify';

function Home() {

  const dispatch = useDispatch();

  const products = [
    {
      id: 101,
      name: 'Fresh Tomatoes',
      price: 30,
      weight: '1 kg',
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400'
    },
    {
      id: 102,
      name: 'Fresh Apples',
      price: 120,
      weight: '1 kg',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400'
    },
    {
      id: 103,
      name: 'Fresh Milk',
      price: 32,
      weight: '500 ml',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400'
    },
    {
      id: 104,
      name: 'Fresh Carrots',
      price: 50,
      weight: '1 kg',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400'
    },
    {
      id: 105,
      name: 'Green Broccoli',
      price: 80,
      weight: '500 g',
      image: 'https://img.freepik.com/premium-photo/healthy-brocoli-isolated-white-background_1161277-519.jpg?w=2000'
    },
    {
      id: 106,
      name: 'Fresh Oranges',
      price: 90,
      weight: '1 kg',
      image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400'
    },
    {
      id: 107,
      name: 'Brown Bread',
      price: 45,
      weight: '400 g',
      image: 'https://img.freepik.com/premium-photo/close-up-brown-bread-white-background-with-clipping-path_1026019-599.jpg'
    },
    {
      id: 108,
      name: 'Fresh Grapes',
      price: 85,
      weight: '500 g',
      image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400'
    }
  ];

  // Add product to cart
  const handleAddToCart = (item) => {

    dispatch(addToCart(item));

    toast.success(
      `${item.name} added to cart successfully!`
    );

  };

  return (

    <div className="home-page">

      {/* Animated Welcome Section */}

      <section className="hero-section">

        <div className="hero-background"></div>

        {/* Animated Grocery Items */}

<div className="floating-groceries">

  {/* Vegetables */}
  <div className="floating-item item-one">🥦</div>
  <div className="floating-item item-two">🥕</div>
  <div className="floating-item item-three">🍅</div>
  <div className="floating-item item-four">🥬</div>

  {/* Fruits */}
  <div className="floating-item item-five">🍎</div>
  <div className="floating-item item-six">🍇</div>
  <div className="floating-item item-seven">🍊</div>
  <div className="floating-item item-eight">🍌</div>

  {/* Non-Veg */}
  <div className="floating-item item-nine">🍗</div>
  <div className="floating-item item-ten">🐟</div>
  <div className="floating-item item-eleven">🥚</div>

  {/* Groceries */}
  <div className="floating-item item-twelve">🥛</div>
  <div className="floating-item item-thirteen">🍞</div>
  <div className="floating-item item-fourteen">🧀</div>
  <div className="floating-item item-fifteen">🥤</div>
  <div className="floating-item item-sixteen">🍪</div>

</div>

        <div className="hero-content">

          <p className="hero-tag">
            🥬 FRESHNESS EVERY DAY
          </p>

          <h1>
            Welcome to
            <br />
            <span>BigBasket!</span>
          </h1>

          <h2>
            Fresh Groceries,
            <br />
            Delivered With Love!
          </h2>

          <p>
            Discover fresh vegetables, fruits, dairy products
            and everyday essentials at amazing prices.
          </p>

          <a href="#best-sellers" className="shop-btn">
            Explore Products →
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Fresh grocery vegetables"
          />

          <div className="image-label">
            <span>🌱</span>
            <div>
              <h3>100% Fresh</h3>
              <p>Quality Products</p>
            </div>
          </div>

        </div>

      </section>


      {/* Promotional Banner */}

      <section className="offer-banner">

        <div>
          <h2>Freshness You Can Trust!</h2>
          <p>Enjoy quality groceries at affordable prices.</p>
        </div>

        <h1>UP TO 30% OFF</h1>

      </section>


      {/* Best Sellers */}

      <section
        className="products-section"
        id="best-sellers"
      >

        <div className="section-heading">

          <h2>Our Best Sellers</h2>

          <p>
            Fresh products at great prices
          </p>

        </div>

        <div className="product-container">

          {products.map((item) => (

            <div className="product-card" key={item.id}>

              <div className="product-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>

              <div className="product-info">

                <h3>{item.name}</h3>

                <p>{item.weight}</p>

                <div className="product-bottom">

                  <h4>₹{item.price}</h4>

                  <button
                    onClick={() => handleAddToCart(item)}
                  >
                    Add +
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* Footer */}

      <footer className="footer">

        <h2>BigBasket</h2>

        <p>
          Your everyday grocery shopping destination.
        </p>

        <p>
          © 2026 Grocery Shopping Website. All Rights Reserved.
        </p>

      </footer>

    </div>

  );

}

export default Home;
