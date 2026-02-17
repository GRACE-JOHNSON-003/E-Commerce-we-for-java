import { useDispatch, useSelector } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { formatPrice } from "../utils/currency";

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [totalAmount, setTotalAmount] = useState(0);

  const safeCart = cart && Array.isArray(cart) ? cart : [];

  useEffect(() => {
    const total = safeCart.reduce((acc, curr) => {
      if (curr && typeof curr.price === "number") return acc + curr.price;
      return acc;
    }, 0);
    setTotalAmount(total);
  }, [cart]);

  const removeItem = (id) => {
    dispatch(remove(id));
    toast.error("Item removed from cart");
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-96 bg-white dark:bg-slate-900 dark:border-l dark:border-slate-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-slate-700 shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2 dark:text-white">
            <ShoppingBag className="w-6 h-6" />
            Shopping Cart ({safeCart.length})
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          {safeCart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="w-24 h-24 text-gray-300 dark:text-slate-600 mb-4" />
              <p className="text-gray-500 dark:text-slate-400 text-lg mb-4">Your cart is empty</p>
              <Link
                to="/products"
                onClick={onClose}
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {safeCart.map((item, index) => (
                <div
                  key={item?.id ?? `cart-item-${index}`}
                  className="flex gap-4 p-3 border dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow"
                >
                  <img
                    src={item?.image || ""}
                    alt={item?.title || "Product"}
                    className="w-20 h-20 object-contain rounded"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/80"; }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm line-clamp-2 mb-1 dark:text-slate-200">
                      {item?.title ?? "Product"}
                    </h3>
                    <p className="text-green-600 dark:text-green-400 font-bold">
                      {formatPrice(typeof item?.price === "number" ? item.price : 0)}
                    </p>
                  </div>
                  <button
                    onClick={() => item?.id != null && removeItem(item.id)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {safeCart.length > 0 && (
          <div className="border-t dark:border-slate-700 p-4 space-y-4 shrink-0">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold dark:text-slate-200">Total:</span>
              <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatPrice(typeof totalAmount === "number" && !Number.isNaN(totalAmount) ? totalAmount : 0)}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={onClose}
              className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-lg font-semibold transition-colors"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="block w-full text-center py-2 text-gray-600 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
