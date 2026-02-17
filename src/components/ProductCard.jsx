import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { formatPrice, convertToINR, formatINR } from "../utils/currency";

const ProductCard = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  // Calculate discount (random 10-30% for demo)
  const discount = Math.floor(Math.random() * 21) + 10;
  const originalPrice = convertToINR(post.price / (1 - discount / 100));
  
  const isInCart = cart.some((p) => p.id === post.id);

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(add(post));
    toast.success("Item added to cart!");
  };

  const removeFromCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(remove(post.id));
    toast.error("Item removed from cart");
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const rating = post.rating?.rate || 4.5;
  const reviewCount = post.rating?.count || 0;

  return (
    <Link to={`/product/${post.id}`}>
      <div className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-500 relative">
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          {discount}% OFF
        </div>

        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`}
          />
        </button>

        {/* Product Image */}
        <div className="relative h-64 bg-gray-100 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 p-4"
          />
          {/* Quick Add Button Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            {isInCart ? (
              <button
                onClick={removeFromCart}
                className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-red-600"
              >
                Remove from Cart
              </button>
            ) : (
              <button
                onClick={addToCart}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-green-700"
              >
                <ShoppingCart className="w-5 h-5" />
                Quick Add
              </button>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <div className="text-xs text-gray-500 uppercase mb-1">
            {post.category}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12 group-hover:text-green-600 transition-colors">
            {post.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {rating.toFixed(1)} ({reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl font-bold text-green-600">
              {formatPrice(post.price)}
            </span>
            <span className="text-sm text-gray-400 line-through">
              {formatINR(originalPrice)}
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={isInCart ? removeFromCart : addToCart}
            className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${
              isInCart
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {isInCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
