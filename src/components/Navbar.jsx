import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { setSelectedCategory, setSelectedPrice, updateFilteredProducts } from "../redux/Slices/CartSlice";
import { logout } from "../redux/Slices/AuthSlice";
import toast from "react-hot-toast";
import CartDrawer from "./CartDrawer";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [inputData, setInput] = useState("");
  const [dropdownProducts, setDropdownProducts] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { cart } = useSelector((state) => state);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.products?.data || []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/");
  };

  // Filter products for dropdown whenever input changes
  const handleInput = (event) => {
    const value = event.target.value;
    setInput(value);

    if (value.trim() === "") {
      setDropdownProducts(products); // show all dropdown options
      setShowDropdown(true);
      return;
    }

    const filtered = products.filter(
      (item) =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.category.toLowerCase().includes(value.toLowerCase())
    );

    setDropdownProducts(filtered); // dropdown only
    setShowDropdown(true);
  };

  const handleSelectProduct = (item) => {
    dispatch(updateFilteredProducts([item])); // update Home products
    // Update sidebar filters globally
    dispatch(setSelectedCategory(item.category));

    // Optionally update price filter
    if (item.price <= 50) dispatch(setSelectedPrice("0-50"));
    else if (item.price <= 100) dispatch(setSelectedPrice("50-100"));
    else dispatch(setSelectedPrice("100+"));
    setShowDropdown(false); // close dropdown
    setInput(""); // clear search input if you want
  };

  // Close dropdown if input is cleared
  useEffect(() => {
    if (inputData === "") setShowDropdown(false);
  }, [inputData]);

  return (
    <div className="relative">
      <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto">
        <NavLink to="/" className="group flex items-center gap-3 ml-5">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-700 shadow-lg shadow-green-500/30 transition-all duration-300 group-hover:shadow-green-500/50 group-hover:scale-105 animate-glow-pulse">
            <ShoppingBag className="w-7 h-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-white via-green-100 to-green-300 bg-clip-text text-transparent whitespace-nowrap tracking-tight">
              RGJBD-COMMERCE
            </span>
            <span className="text-[10px] text-slate-400 -mt-0.5 hidden sm:block">Shop with ease</span>
          </div>
        </NavLink>

        <div className="flex items-center font-medium text-slate-100 mr-5 space-x-6">
          <NavLink to="/" className="relative py-1 group/link">
            <p className="text-slate-100 group-hover/link:text-green-400 transition-colors duration-300">Home</p>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover/link:w-full transition-all duration-300 rounded-full" />
          </NavLink>
          <NavLink to="/products" className="relative py-1 group/link">
            <p className="text-slate-100 group-hover/link:text-green-400 transition-colors duration-300">Products</p>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover/link:w-full transition-all duration-300 rounded-full" />
          </NavLink>
          <NavLink to="/about" className="relative py-1 group/link">
            <p className="text-slate-100 group-hover/link:text-green-400 transition-colors duration-300">About</p>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover/link:w-full transition-all duration-300 rounded-full" />
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/orders" className="relative py-1 group/link">
              <p className="text-slate-100 group-hover/link:text-green-400 transition-colors duration-300">Orders</p>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover/link:w-full transition-all duration-300 rounded-full" />
            </NavLink>
          )}

          {/* Login/Logout */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-slate-300">Hi, {user?.name || user?.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/30 active:scale-100"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login">
              <button className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30 active:scale-100">
                Login
              </button>
            </NavLink>
          )}

          {/* Search bar */}
          <div className="relative group/search">
            <div className="flex items-center w-64 bg-slate-800/80 border border-slate-600/50 rounded-full px-4 py-2.5 shadow-inner transition-all duration-300 focus-within:border-green-500/60 focus-within:ring-2 focus-within:ring-green-500/20 focus-within:bg-slate-800">

              <input
                onChange={handleInput}
                value={inputData}
                type="text"
                placeholder="Search..."
                className="bg-transparent text-gray-200 placeholder-gray-500 focus:outline-none flex-grow text-sm"
                onFocus={() => {
                  setDropdownProducts(products);
                  setShowDropdown(true);
                }}
              />

              <Search className="text-gray-400 w-4 h-4 ml-2 transition-colors group-focus-within/search:text-green-400 shrink-0" />
            </div>

            {/* 🔍 Search dropdown */}
            {showDropdown && dropdownProducts.length > 0 && (
              <div className="absolute top-12 left-0 w-64 bg-slate-800 border border-slate-600/50 text-white rounded-xl shadow-xl shadow-black/30 z-50 max-h-64 overflow-y-auto animate-fade-in">
                {dropdownProducts.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleSelectProduct(item)}
                    className="p-2.5 hover:bg-slate-700/80 cursor-pointer flex items-center space-x-3 transition-colors rounded-lg"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-8 h-8 rounded object-contain"
                    />
                    <div className="truncate">
                      <p className="text-sm font-medium truncate w-44">{item.title}</p>
                      <p className="text-xs text-gray-400">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Cart Icon with Drawer */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="relative p-2.5 hover:bg-slate-700/80 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <ShoppingBag className="text-2xl text-slate-100 hover:text-green-400 transition-colors" />
            {cart && cart.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-green-500 text-xs min-w-[1.25rem] h-5 px-1 flex justify-center items-center rounded-full text-white font-bold shadow-lg shadow-green-500/40 ring-2 ring-slate-900">
                {cart.length}
              </span>
            )}
          </button>

          {/* Admin Link */}
          {isAuthenticated && user?.email === "admin@rgjbd-commerce.com" && (
            <NavLink to="/admin">
              <button className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30">
                Admin
              </button>
            </NavLink>
          )}
        </div>
      </nav>
      
      {/* Cart Drawer */}
      <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </div>
  );
};

export default Navbar;
