import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Deserts from "./Deserts";
import Orders from "./Orders";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

function App() {

  const cartItems = useSelector(globalState => globalState.cart);

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

          {/* Company Logo */}
          <div className="company-logo">
            <h1>Foodies Hub<span>.</span></h1>
            <p>FOOD DELIVERY</p>
          </div>

          {/* Menu Items */}
          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </Link>

            <Link to="/veg" className="nav-link">
              <span className="nav-icon">🥗</span>
              <span>Veg</span>
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              <span>Non-Veg</span>
            </Link>

            <Link to="/deserts" className="nav-link">
              <span className="nav-icon">🍰</span>
              <span>Desserts</span>
            </Link>

            <Link to="/orders" className="nav-link">
              <span className="nav-icon">📋</span>
              <span>Orders</span>
            </Link>

            <Link to="/cart" className="nav-link">
              <span className="nav-icon">🛒</span>
              <span>Cart</span>
              <span className="cart-count">{cartItems.length}</span>
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About Us</span>
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main className="main-content">

          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/deserts" element={<Deserts />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/aboutus" element={<AboutUs />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;