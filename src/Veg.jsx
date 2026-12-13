import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './cartSlice.js';
import { toast } from 'react-toastify';

function Veg() {
  const dispatch = useDispatch();

  const vegetables = [
    { id: 1, name: 'Fresh Tomato', price: 30, weight: '1 kg', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500' },
    { id: 2, name: 'Fresh Potato', price: 25, weight: '1 kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500' },
    { id: 3, name: 'Fresh Onion', price: 40, weight: '1 kg', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500' },
    { id: 4, name: 'Fresh Carrot', price: 50, weight: '1 kg', image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500' },
    { id: 5, name: 'Broccoli', price: 80, weight: '500 g', image: 'https://img.freepik.com/premium-photo/healthy-brocoli-isolated-white-background_1161277-519.jpg?w=2000' },
    { id: 6, name: 'Cucumber', price: 35, weight: '1 kg', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500' },
    { id: 7, name: 'Brinjal', price: 40, weight: '1 kg', image: 'https://tse4.mm.bing.net/th/id/OIP.V8lA6RNevJbxZ0iXGwSXrQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 8, name: 'Capsicum', price: 60, weight: '500 g', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500' },
    { id: 9, name: 'Green Chilli', price: 45, weight: '250 g', image: 'https://www.shutterstock.com/image-photo/green-pepper-isolated-on-white-260nw-710758033.jpg' },
    { id: 10, name: 'Sweet Corn', price: 35, weight: '1 piece', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500' },
    { id: 11, name: 'Mushroom', price: 90, weight: '200 g', image: 'https://static.wixstatic.com/media/07a708_deefad7e3720422ea9736fa47b105e77~mv2.webp/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/07a708_deefad7e3720422ea9736fa47b105e77~mv2.webp' },
    { id: 12, name: 'Pumpkin', price: 40, weight: '1 kg', image: 'https://static.vecteezy.com/system/resources/previews/047/408/459/non_2x/realistic-pumpkin-illustration-for-halloween-or-thanksgiving-free-vector.jpg' },
    { id: 13, name: 'Fresh Garlic', price: 120, weight: '500 g', image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500' },
    { id: 14, name: 'Fresh Ginger', price: 100, weight: '500 g', image: 'https://cdn.cocoactivenutrition.com/media/og_images/lessons/ginger-root_og_1781933096.png' },
    { id: 15, name: 'Radish', price: 30, weight: '500 g', image: 'https://i.etsystatic.com/19727526/r/il/7685ae/6614282263/il_1080xN.6614282263_os59.jpg' },
    { id: 16, name: 'Fresh Cabbage', price: 35, weight: '1 piece', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500' },
    { id: 17, name: 'Cauliflower', price: 45, weight: '1 piece', image: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?w=500' },
    { id: 18, name: 'Fresh Spinach', price: 25, weight: '1 bunch', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500' },
    { id: 19, name: 'Ladies Finger', price: 40, weight: '500 g', image: 'https://5.imimg.com/data5/DH/XH/IB/SELLER-63277527/lady-finger-1000x1000.jpg' },
    { id: 20, name: 'Green Peas', price: 60, weight: '500 g', image: 'https://static.india.com/wp-content/uploads/2023/01/Green-Peas.jpg' }
  ];

  return (
    <div className="veg-page">

      <section className="veg-products">

        <div className="veg-heading">
          <h2> Shop Fresh Vegetables 🥕</h2>
        </div>

        <div className="veg-container">

          {vegetables.map((item) => (
            <div className="veg-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <div className="veg-details">
                <h3>{item.name}</h3>
                <p>{item.weight}</p>
                <h4>₹{item.price}</h4>

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`${item.name} added to cart Successfully!`);
                  }}
                >
                  ADD TO BASKET
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      <footer className="veg-footer">
        <h2>bigbasket</h2>
        <p>Fresh vegetables delivered to your home.</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Veg;