import React from "react";
import "./Fruits.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";

function Fruits() {
  const dispatch = useDispatch();

  const fruits = [
    { id: 301, name: "Fresh Apple", weight: "1 kg", price: 180, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500" },
    { id: 302, name: "Fresh Banana", weight: "1 dozen", price: 60, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500" },
    { id: 303, name: "Fresh Orange", weight: "1 kg", price: 90, image: "https://media.istockphoto.com/id/477836156/photo/orange-fruit-isolated-on-white.jpg?s=612x612&w=0&k=20&c=NQYciPqF0kRqnDMx7Vy96Qhtx2c37OiKPXtjMR3Oy-Y=" },
    { id: 304, name: "Green Grapes", weight: "500 g", price: 70, image: "https://t4.ftcdn.net/jpg/02/57/64/45/360_F_257644572_U7yQOYMsd7WSTEkGQis2ka9AXwb0UmHo.jpg" },
    { id: 305, name: "Watermelon", weight: "1 piece", price: 50, image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500" },
    { id: 306, name: "Fresh Mango", weight: "1 kg", price: 120, image: "https://pbs.twimg.com/profile_images/1672233675805585408/wej1-Qtm_400x400.jpg" },
    { id: 307, name: "Pomegranate", weight: "500 g", price: 100, image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=500" },
    { id: 308, name: "Pineapple", weight: "1 piece", price: 65, image: "https://thumbs.dreamstime.com/b/pineapple-slices-isolated-white-30985039.jpg" },
    { id: 309, name: "Papaya", weight: "1 kg", price: 55, image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=500" },
    { id: 310, name: "Strawberry", weight: "200 g", price: 110, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500" },
    { id: 311, name: "Kiwi", weight: "3 pieces", price: 90, image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=500" },
    { id: 312, name: "Sweet Lime", weight: "1 kg", price: 80, image: "https://i.pinimg.com/originals/e8/64/8b/e8648b19d008f5950b72922862b69f4a.jpg" },
    { id: 313, name: "Guava", weight: "500 g", price: 45, image: "https://tse4.mm.bing.net/th/id/OIP.BZ7xu56f86DYrvoJC78b_AHaFw?r=0&w=1260&h=980&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 314, name: "Dragon Fruit", weight: "1 piece", price: 90, image: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=500" },
    { id: 315, name: "Muskmelon", weight: "1 piece", price: 60, image: "https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=500" },
    { id: 316, name: "Pear", weight: "500 g", price: 100, image: "https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?w=500" },
    { id: 317, name: "Fresh Cherries", weight: "200 g", price: 150, image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=500" },
    { id: 318, name: "Avocado", weight: "2 pieces", price: 120, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500" },
    { id: 319, name: "Coconut", weight: "1 piece", price: 40, image: "https://www.newnessplant.com/uploads/e064544c4348b774aed8380abc06d459.jpg" },
    { id: 320, name: "Fresh Lemon", weight: "500 g", price: 35, image: "https://static.vecteezy.com/system/resources/previews/007/282/256/large_2x/fresh-lemon-fruit-free-photo.jpg" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <div className="fruits-page">
      <section className="fruits-products">
        <div className="fruits-heading">
          <h2>Shop Fresh Fruits 🍎</h2>
        </div>

        <div className="fruits-grid">
          {fruits.map((item) => (
            <div className="fruits-card" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy" />

              <div className="fruits-details">
                <h3>{item.name}</h3>
                <p>{item.weight}</p>
                <h4>₹{item.price}</h4>

                <button onClick={() => handleAddToCart(item)}>
                  ADD TO BASKET
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="fruits-footer">
        <h2>bigbasket</h2>
        <p>Fresh Fruits Delivered to Your Doorstep</p>
        <p>© 2026 BigBasket. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Fruits;