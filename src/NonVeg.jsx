import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const nonVegItems = [
    { id: 1, name: "Chicken Biryani", price: 220, category: "Biryani", rating: "4.8", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400" },
    { id: 2, name: "Mutton Biryani", price: 280, category: "Biryani", rating: "4.7", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500" },
    { id: 3, name: "Chicken 65", price: 180, category: "Starters", rating: "4.6", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 4, name: "Butter Chicken", price: 240, category: "Main Course", rating: "4.8", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 5, name: "Chicken Tikka", price: 220, category: "Starters", rating: "4.5", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 6, name: "Tandoori Chicken", price: 320, category: "Tandoori", rating: "4.9", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 7, name: "Fish Fry", price: 200, category: "Seafood", rating: "4.5", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 8, name: "Prawn Masala", price: 260, category: "Seafood", rating: "4.7", image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" },
    { id: 9, name: "Chicken Fried Rice", price: 170, category: "Rice", rating: "4.4", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 10, name: "Egg Fried Rice", price: 140, category: "Rice", rating: "4.3", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
    { id: 11, name: "Chicken Noodles", price: 160, category: "Noodles", rating: "4.5", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 12, name: "Egg Curry", price: 130, category: "Main Course", rating: "4.2", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 13, name: "Mutton Curry", price: 290, category: "Main Course", rating: "4.8", image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: 14, name: "Chicken Lollipop", price: 190, category: "Starters", rating: "4.6", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500" },
    { id: 15, name: "Chilli Chicken", price: 180, category: "Starters", rating: "4.5", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 16, name: "Chicken Shawarma", price: 120, category: "Fast Food", rating: "4.4", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 17, name: "Grilled Chicken", price: 300, category: "Grill", rating: "4.7", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500" },
    { id: 18, name: "Chicken Kebab", price: 200, category: "Starters", rating: "4.6", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 19, name: "Fish Biryani", price: 250, category: "Biryani", rating: "4.5", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 20, name: "Prawn Biryani", price: 280, category: "Biryani", rating: "4.7", image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" }
  ];

  let dispatch = useDispatch();

  return (
    <div className="nonveg-container">

      <ToastContainer position="top-right" autoClose={3000} />

      <div className="nonveg-grid">

        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image">
              <img src={item.image} alt={item.name} />
              
            </div>

            <div className="nonveg-details">

              <h3>{item.name}</h3>

              <p className="nonveg-category">{item.category}</p>

              <div className="nonveg-bottom">
                <span className="nonveg-price">₹{item.price}</span>
                <span className="nonveg-rating">⭐ {item.rating}</span>
              </div>

              <button onClick={() => {
                dispatch(addToCart(item));
                toast.success(`Product ${item.name} added to cart successfully!`);
              }}>
                Add to Cart
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default NonVeg;