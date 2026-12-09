
import "./Deserts.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function Deserts() {

  const dispatch = useDispatch();

  const desserts = [
    {
      id: 1,
      name: "Chocolate Cake",
      price: 180,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 2,
      name: "Black Forest Cake",
      price: 220,
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500"
    },
    {
      id: 3,
      name: "Strawberry Cake",
      price: 200,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500"
    },
    {
      id: 4,
      name: "Chocolate Brownie",
      price: 120,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 5,
      name: "Ice Cream",
      price: 100,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 6,
      name: "Chocolate Donut",
      price: 90,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 7,
      name: "Cupcake",
      price: 80,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
      id: 8,
      name: "Cheesecake",
      price: 190,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 9,
      name: "Waffles",
      price: 150,
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 10,
      name: "Pancakes",
      price: 140,
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    },
    {
      id: 11,
      name: "Macarons",
      price: 160,
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
    },
    {
      id: 12,
      name: "Tiramisu",
      price: 210,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
      id: 13,
      name: "Gulab Jamun",
      price: 80,
      image: "https://images.pexels.com/photos/9198596/pexels-photo-9198596.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 14,
      name: "Rasgulla",
      price: 70,
      image: "https://images.pexels.com/photos/39959160/pexels-photo-39959160/free-photo-of-delicious-indian-sweet-rasgulla-on-clay-plate.jpeg?auto=compress&dpr=1&w=800"
    },
    {
      id: 15,
      name: "Fruit Salad",
      price: 110,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500"
    },
    {
      id: 16,
      name: "Pudding",
      price: 100,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      id: 17,
      name: "Donuts",
      price: 130,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 18,
      name: "Red Velvet Cake",
      price: 240,
      image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500"
    },
    {
      id: 19,
      name: "Ice Cream Sundae",
      price: 170,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500"
    },
    {
      id: 20,
      name: "Chocolate Mousse",
      price: 160,
      image: "https://images.unsplash.com/photo-1530640866372-0ac81d94eea7?w=500"
    }
  ];

  return (
    <div className="desserts-page">

      <ToastContainer position="top-right" autoClose={3000} />

      <div className="desserts-grid">

        {desserts.map((item) => (

          <div className="dessert-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://placehold.co/500x350/fff0f1/e23744?text=Dessert";
              }}
            />

            <div className="dessert-info">

              <h3>{item.name}</h3>

              <p>⭐ 4.5 Rating</p>

              <h4>₹{item.price}</h4>

              <button
                onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(
                    `Product ${item.name} added to cart successfully!`
                  );
                }}
              >
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Deserts;
