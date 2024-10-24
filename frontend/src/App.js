import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { WishlistProvider } from "./context/WishlistContext";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Nike from "./pages/Nike";
import Louis from "./pages/Louis";
import MenCollection from "./pages/MenCollection";
import WomenCollection from "./pages/WomenCollection";
import ReviewForm from "./components/ReviewForm";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import BrandsCollection from "./pages/BrandsCollection";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import GucciCollection from "./pages/GucciCollection";
import Wishlist from "./components/Wishlist";
import SignUp from "./pages/SignUp";
import Help from './components/Help';
import ContactUs from './pages/ContactUs';
import Activation from './pages/Activation';
import { CartProvider } from './context/CartContext';
import KidsCollection from './pages/KidsCollection';
import ErrorMessage404 from './pages/ErrorMessage404';
import About from './pages/About';
import Login from './pages/login';
import SearchList from './components/SearchList';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard';
import OnlySellerPrivateRoute from './components/OnlySellerPrivateRoute';
import UpdateProducts from './components/UpdateProducts';
import OrderDetails from "./pages/OrderDetails.js";
import "./index.css";
import Checkout from "./pages/Checkout.js";

function AppRoutes() {
  const location = useLocation(); // Get the current route

  // Define paths where you want to hide the Navbar and Footer
  const noHeaderFooterPaths = [
    "/activation",
    "/signup",
    "/login",
    "/Dashboard",
    "/OrderDetails",
  ];

  // Define paths where you want to hide the Help component
  const noHelpPaths = ["/Dashboard"];

  // Conditionally apply padding only if Navbar is present
  const isNavbarVisible = !noHeaderFooterPaths.includes(location.pathname);
  const mainContentStyle = isNavbarVisible ? { paddingTop: "80px" } : {}; // No padding for routes without Navbar

  // Conditionally apply padding only if Navbar is present
  const isHelpVisible = !noHelpPaths.includes(location.pathname);

  return (
    <>
      {/* Conditionally render Navbar based on the current route */}
      {isNavbarVisible && <Navbar />}
      <div className="main-content" style={mainContentStyle}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/men' element={<MenCollection />} />
          <Route path='/women' element={<WomenCollection />} />
          <Route path='/kids' element={<KidsCollection />} />
          <Route path='/brands' element={<BrandsCollection />} />
          <Route path='/edit-profile' element={<EditProfile />} />
          <Route path='/gucci' element={<GucciCollection />} />
          <Route path='/product' element={<Product />} />
          <Route path='/reviewform' element={<ReviewForm />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/nike' element={<Nike />} />
          <Route path='/louis' element={<Louis />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/error' element={<ErrorMessage404 />} />
          <Route path='/activation' element={<Activation />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/search' element={<SearchList />} />
          <Route path="/OrderDetails" element={<OrderDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route element={<OnlySellerPrivateRoute />}>
            <Route path='/update-product/:productId' element={<UpdateProducts />} />
            <Route element={<PrivateRoute />}>
              <Route path="/Dashboard" element={<Dashboard />} />
            </Route>
          </Route>
        </Routes>
      </div>
      {isHelpVisible && <Help />}
      {!noHeaderFooterPaths.includes(location.pathname) && (
        <>
          <Footer />
        </>
      )}
    </>
  );
}

const App = () => {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <AppRoutes />
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
};

export default App;
