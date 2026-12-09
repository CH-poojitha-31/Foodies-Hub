import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Veg() {
 


  const vegItems = [
    { id: 1, name: "Paneer Butter Masala", price: 180, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400" },
    { id: 2, name: "Veg Biryani", price: 150, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400" },
    { id: 3, name: "Masala Dosa", price: 80, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400" },
    { id: 4, name: "Idli Sambar", price: 60, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400" },
    { id: 5, name: "Veg Fried Rice", price: 120, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400" },
    { id: 6, name: "Palak Paneer", price: 170, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400" },
    { id: 7, name: "Chole Bhature", price: 100, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" },
    { id: 8, name: "Veg Noodles", price: 110, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400" },
    { id: 9, name: "Pav Bhaji", price: 90, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400" },
    { id: 10, name: "Aloo Paratha", price: 70, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400" },
    { id: 11, name: "Veg Pizza", price: 200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 12, name: "Veg Burger", price: 100, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400" },
    { id: 13, name: "Mushroom Curry", price: 160, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400" },
    { id: 14, name: "Veg Momos", price: 90, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400" },
    { id: 15, name: "Gobi Manchurian", price: 120, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400" },
    { id: 16, name: "Veg Thali", price: 180, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" },
    { id: 17, name: "Malai Kofta", price: 190, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400" },
    { id: 18, name: "Veg Sandwich", price: 80, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400" },
    { id: 19, name: "Pani Puri", price: 50, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" },
    { id: 20, name: "Veg Spring Rolls", price: 100, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400" }
  ];
   let dispatch = useDispatch();

  return (
    <div className="veg-container">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="veg-grid">
        {vegItems.map((item) => (
          <div className="veg-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <span className="fresh-badge">Fresh</span>

            <div className="veg-details">
              <h3>{item.name}</h3>
              <p className="veg-price">₹{item.price}</p>
              
                      <button onClick={() => {dispatch(addToCart(item));
							      toast.success(`Product ${item.name} added to cart successfully!`);}}>  
		Add to Cart
	</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Veg;