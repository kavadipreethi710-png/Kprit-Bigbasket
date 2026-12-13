import React from "react";
import "./Grocery.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";

function Grocery() {
  const dispatch = useDispatch();

  const products = [
    { id: 201, name: "Basmati Rice", price: 140, weight: "1 kg", image: "https://tse3.mm.bing.net/th/id/OIP.1b2Yukhn-reuyuv6ELTk0gHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 202, name: "Toor Dal", price: 120, weight: "1 kg", image: "https://tse1.mm.bing.net/th/id/OIP.syYOJ8mHFpb32aYZlB4UPgHaJs?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 203, name: "Wheat Flour", price: 55, weight: "1 kg", image: "https://images.deliveryhero.io/image/darkstores/groceries-catalog/products/KW_905856.jpg" },
    { id: 204, name: "Cooking Oil", price: 150, weight: "1 litre", image: "https://cdn.zeptonow.com/production/ik-seo/tr:w-470,ar-5333-5333,pr-true,f-auto,q-40,dpr-2/cms/product_variant/5ed51821-8224-486f-b372-7558c32b6d4b/Gold-Drop-Cooking-Oil-Sunflower-Pouch.jpeg" },
    { id: 205, name: "White Sugar", price: 45, weight: "1 kg", image: "https://www.umall.com.au/cdn/shop/files/1_11358c39-109f-47b4-a007-4edfa4f7966d.jpg?v=1750404784" },
    { id: 206, name: "Iodized Salt", price: 25, weight: "1 kg", image: "https://cf.shopee.com.my/file/63e35d4936b073a949b91db6bb6ee818" },
    { id: 207, name: "Green Gram", price: 110, weight: "1 kg", image: "https://cdn.mafrservices.com/sys-master-root/hc0/h18/27011293544478/167679_main.jpg" },
    { id: 208, name: "Chana Dal", price: 90, weight: "1 kg", image: "https://www.indiaathome.co.nz/cdn/shop/files/chana_dal_1kg_2048x2048.png?v=1695603770" },
    { id: 209, name: "Chickpeas", price: 100, weight: "1 kg", image: "https://goodiessupermarket.co.uk/cdn/shop/files/Gz3_Qd-ilESZaxbhsFbGXpdgnVqBUldK7HnvRwxguy4.png?v=1770955984&width=1024" },
    { id: 210, name: "Poha", price: 60, weight: "500 g", image: "https://bsfoods.in/wp-content/uploads/2025/12/Poha-1593x2048.jpg" },
    { id: 211, name: "Semolina Rava", price: 50, weight: "500 g", image: "https://tse4.mm.bing.net/th/id/OIP.xkcxIJvC34SmQfszYpGnHgHaJF?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 212, name: "Besan Flour", price: 65, weight: "500 g", image: "https://down-th.img.susercontent.com/file/sg-11134201-823rg-mp3exxc7vqq3c3" },
    { id: 213, name: "Maida", price: 45, weight: "1 kg", image: "https://m.media-amazon.com/images/I/81HDwe9boiL._SL1500_.jpg" },
    { id: 214, name: "Italian Pasta", price: 75, weight: "500 g", image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=600" },
    { id: 215, name: "Instant Noodles", price: 50, weight: "Pack", image: "https://tse4.mm.bing.net/th/id/OIP.ehLguY4erSbyX4jegb3_AQHaFO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 216, name: "Tea Powder", price: 120, weight: "250 g", image: "https://m.media-amazon.com/images/I/413r23AVmkL._SX569_.jpg" },
    { id: 217, name: "Coffee Powder", price: 150, weight: "200 g", image: "https://asifprosolutions.com/cdn/shop/files/nescafeclassic50gm_597dda80-9cc1-418e-bfa6-df9ecfc9bcf4.png?v=1772650199&width=1445" },
    { id: 218, name: "Butter Cookies", price: 35, weight: "200 g", image: "https://indianmarket.fi/cdn/shop/files/BRITANNIAGoodDayButterCookies200g.png?v=1730743008&width=720" },
    { id: 219, name: "Turmeric Powder", price: 45, weight: "200 g", image: "https://bonmasala.com/wp-content/uploads/2026/05/Turmeric-Powder-BON-700x900.png" },
    { id: 220, name: "Red Chilli Powder", price: 55, weight: "200 g", image: "https://m.media-amazon.com/images/I/611XUlpeUYL.jpg" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <div className="grocery-page">

      <section className="grocery-products">

        <div className="grocery-heading">
          <h2>🛒 Shop Everyday Groceries</h2>
        </div>

        <div className="grocery-grid">

          {products.map((item) => (
            <div className="grocery-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <div className="grocery-details">

                <h3>{item.name}</h3>

                <p>{item.weight}</p>

                <h4>₹{item.price}</h4>

                <button
                  onClick={() => handleAddToCart(item)}
                >
                  ADD TO BASKET
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      <footer className="grocery-footer">
        <h2>bigbasket</h2>
        <p>Fresh groceries delivered to your home.</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Grocery;