import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Payment from "./pages/Payment";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import AdminDashboard from "./pages/AdminDashboard";
import About from "./pages/About";
import OrderHistory from "./pages/OrderHistory";
import OrderDetail from "./pages/OrderDetail";
import Footer from "./Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import { initializeAuth } from "./redux/Slices/AuthSlice";
import { setOrders } from "./redux/Slices/OrdersSlice";

const ORDERS_STORAGE_KEY = "rgjbd_orders";

const App = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const orders = useSelector((state) => state.orders?.list ?? []);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  // Load current user's orders from localStorage when user changes
  useEffect(() => {
    if (user?.email) {
      try {
        const stored = localStorage.getItem(`${ORDERS_STORAGE_KEY}_${user.email}`);
        dispatch(setOrders(stored ? JSON.parse(stored) : []));
      } catch {
        dispatch(setOrders([]));
      }
    } else {
      dispatch(setOrders([]));
    }
  }, [user?.email, dispatch]);

  // Persist orders to localStorage whenever they change (for current user)
  useEffect(() => {
    if (user?.email && Array.isArray(orders)) {
      localStorage.setItem(`${ORDERS_STORAGE_KEY}_${user.email}`, JSON.stringify(orders));
    }
  }, [user?.email, orders]);

  return(
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen">
        <div className="bg-slate-950 fixed w-full z-10 border-b border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
          <Navbar />
        </div>

        <div className="flex-1 pt-16"> {/* pt-16 to offset fixed navbar height */}
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/orders/:orderId" element={<OrderDetail />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </ErrorBoundary>
  );
};

export default App;
