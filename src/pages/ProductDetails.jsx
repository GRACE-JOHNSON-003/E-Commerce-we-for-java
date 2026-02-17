import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import { comprehensiveProducts } from "../data/productsData";
import { Star, ShoppingCart, Heart, ArrowLeft, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { formatPrice, convertToINR, formatINR } from "../utils/currency";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state);
  
  const productId = id ? parseInt(id) : null;
  const product = productId ? comprehensiveProducts.find((p) => p.id === productId) : null;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product || !productId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Product not found</p>
          <button
            onClick={() => navigate("/products")}
            className="text-green-600 hover:text-green-700"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const isInCart = cart && Array.isArray(cart) ? cart.some((p) => p && p.id === product.id) : false;
  const rating = product.rating?.rate || 4.5;
  const reviewCount = product.rating?.count || 0;
  const discount = 20;
  const originalPrice = convertToINR(product.price / (1 - discount / 100));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(add(product));
    }
    toast.success(`${quantity} item(s) added to cart!`);
  };

  const handleRemoveFromCart = () => {
    dispatch(remove(product.id));
    toast.error("Item removed from cart");
  };

  // Mock reviews
  const reviews = [
    {
      id: 1,
      name: "John Doe",
      rating: 5,
      comment: "Excellent product! Highly recommend.",
      date: "2024-01-15",
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 4,
      comment: "Good quality, fast shipping.",
      date: "2024-01-10",
    },
    {
      id: 3,
      name: "Mike Johnson",
      rating: 5,
      comment: "Perfect! Exactly as described.",
      date: "2024-01-05",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div>
              <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-8"
                />
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="text-sm text-gray-500 uppercase">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {rating.toFixed(1)} ({reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-green-600">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xl text-gray-400 line-through">
                    {formatINR(originalPrice)}
                  </span>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {discount}% OFF
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block font-semibold mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border rounded-lg hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border rounded-lg hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-6">
                {isInCart ? (
                  <button
                    onClick={handleRemoveFromCart}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                )}
                <button
                  onClick={() => {
                    setIsWishlisted(!isWishlisted);
                    toast.success(
                      isWishlisted
                        ? "Removed from wishlist"
                        : "Added to wishlist"
                    );
                  }}
                  className={`p-3 border-2 rounded-lg transition-colors ${
                    isWishlisted
                      ? "border-red-500 text-red-500"
                      : "border-gray-300 hover:border-red-500"
                  }`}
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isWishlisted ? "fill-red-500" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Features */}
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Key Features</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span>Free Shipping</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span>30-Day Return Policy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span>Warranty Included</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t p-8">
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold">{review.name}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
