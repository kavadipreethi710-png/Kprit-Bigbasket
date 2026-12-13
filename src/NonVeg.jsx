import React from 'react';
import './NonVeg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './cartSlice.js';
import { toast } from 'react-toastify';

function NonVeg() {

  const dispatch = useDispatch();

  const products = [
    { id: 1, name: 'Fresh Chicken', price: 220, weight: '1 kg', image: 'https://www.joesfreshpoultry.com.au/cdn/shop/products/whole-chicken-raw_e5f2733a-99d1-4e09-9fa0-edc51229fe09.jpg?v=1658365905' },
    { id: 2, name: 'Chicken Breast', price: 280, weight: '500 g', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500' },
    { id: 3, name: 'Chicken Drumsticks', price: 240, weight: '500 g', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' },
    { id: 4, name: 'Chicken Wings', price: 200, weight: '500 g', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500' },
    { id: 5, name: 'Chicken Curry Cut', price: 230, weight: '1 kg', image: 'https://tse1.explicit.bing.net/th/id/OIP.chObY1kAOjI6r6i1BCBCdAHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 6, name: 'Mutton Curry Cut', price: 650, weight: '500 g', image: 'https://assets.tendercuts.in/product/P/R/44e5fc66-bd7b-437c-aa09-c6873382bd09.webp' },
    { id: 7, name: 'Mutton Chops', price: 700, weight: '500 g', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500' },
    { id: 8, name: 'Mutton Keema', price: 350, weight: '500 g', image: 'https://evegro.com/wp-content/uploads/2021/08/mutton-keema-cut.jpeg' },
    { id: 9, name: 'Fresh Rohu Fish', price: 180, weight: '1 kg', image: 'https://capon.in/media/2022/04/fresh-rohu-fish-capon.jpg' },
    { id: 10, name: 'Fresh Salmon', price: 450, weight: '500 g', image: 'https://static.vecteezy.com/system/resources/previews/028/775/020/large_2x/fresh-salmon-fish-cut-across-free-photo.jpg' },
    { id: 11, name: 'Pomfret Fish', price: 350, weight: '500 g', image: 'https://seaco-online.com/cdn/shop/collections/Pomfret_Fish_1024x1024.jpg?v=1703054917' },
    { id: 12, name: 'Prawns', price: 320, weight: '500 g', image: 'https://www.thedailymeal.com/img/gallery/whats-the-difference-between-shrimp-and-prawns/l-intro-1670966277.jpg' },
    { id: 13, name: 'Tiger Prawns', price: 450, weight: '500 g', image: 'https://thumbs.dreamstime.com/b/frozen-cooked-pink-prawns-ice-crystals-isolated-white-background-377015503.jpg' },
    { id: 14, name: 'Fresh Crab', price: 300, weight: '500 g', image: 'https://img.freepik.com/premium-photo/spicy-fresh-raw-crabs-isolated-white-background_1059083-919.jpg?w=996' },
    { id: 15, name: 'Squid', price: 280, weight: '500 g', image: 'https://tse3.mm.bing.net/th/id/OIP.l62GlvzJF9eIFc0LHrAOTgHaFI?r=0&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 16, name: 'Country Chicken', price: 380, weight: '1 kg', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500' },
    { id: 17, name: 'Chicken Sausages', price: 180, weight: '500 g', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500' },
    { id: 18, name: 'Chicken Nuggets', price: 160, weight: '500 g', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500' },
    { id: 19, name: 'Duck Meat', price: 420, weight: '500 g', image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=500' },
    { id: 20, name: 'Eggs', price: 75, weight: '6 pieces', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500' }
  ];

  return (
    <div className="nonveg-page">

      <section className="nonveg-products">

        <div className="nonveg-heading">
          <h2> Shop Fresh Non-Veg 🍗</h2>
        </div>

        <div className="nonveg-container">

          {products.map((item) => (

            <div className="nonveg-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <div className="nonveg-details">

                <h3>{item.name}</h3>

                <p>{item.weight}</p>

                <h4>₹{item.price}</h4>

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`${item.name} added to cart successfully!`);
                  }}
                >
                  ADD TO BASKET
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      <footer className="nonveg-footer">

        <h2>bigbasket</h2>

        <p>Fresh meat and seafood delivered to your home.</p>

        <p>© 2026 All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default NonVeg;