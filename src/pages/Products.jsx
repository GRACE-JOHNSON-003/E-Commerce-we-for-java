import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { setProducts, setSelectedCategory, setSelectedPrice, updateFilteredProducts } from "../redux/Slices/CartSlice";
import { comprehensiveProducts } from "../data/productsData";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { Filter, X } from "lucide-react";
import { convertToINR } from "../utils/currency";

const Products = () => {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const dispatch = useDispatch();
  const { filtered, selectedCategory, selectedPrice } = useSelector(
    (state) => state.products
  );

  // Load products
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setPosts(comprehensiveProducts);
      dispatch(setProducts(comprehensiveProducts));
      dispatch(updateFilteredProducts(comprehensiveProducts));
      setLoading(false);
    }, 500);
  }, [dispatch]);

  // Set category from URL param
  useEffect(() => {
    if (categoryParam) {
      dispatch(setSelectedCategory(categoryParam));
    }
  }, [categoryParam, dispatch]);

  // Apply filters
  useEffect(() => {
    let filteredData = posts;

    // Filter by category
    if (selectedCategory && selectedCategory !== "All") {
      filteredData = filteredData.filter(
        (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by price (converted to INR for filtering)
    if (selectedPrice) {
      filteredData = filteredData.filter((item) => {
        const priceInINR = convertToINR(item.price);
        if (selectedPrice === "0-4150") return priceInINR >= 0 && priceInINR <= 4150; // $0-50 = ₹0-4150
        if (selectedPrice === "4150-8300") return priceInINR > 4150 && priceInINR <= 8300; // $50-100 = ₹4150-8300
        if (selectedPrice === "8300+") return priceInINR > 8300; // $100+ = ₹8300+
        return true;
      });
    }

    // Sort products
    if (sortBy === "price-low") {
      filteredData = [...filteredData].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filteredData = [...filteredData].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      filteredData = [...filteredData].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    dispatch(updateFilteredProducts(filteredData));
  }, [selectedCategory, selectedPrice, posts, sortBy, dispatch]);

  const uniqueCategories = ["All", ...new Set(posts.map((e) => e.category))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">
            All Products ({filtered.length})
          </h1>
          <div className="flex items-center gap-4">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden p-2 border rounded-lg"
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6">
        {/* Sidebar Filters */}
        <div
          className={`${
            showFilters ? "block" : "hidden"
          } md:block w-64 bg-white p-4 rounded-lg shadow-sm h-fit sticky top-32`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Filters</h2>
            <button
              onClick={() => setShowFilters(false)}
              className="md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <p className="font-semibold mb-2">Category</p>
            <div className="space-y-1">
              {uniqueCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => dispatch(setSelectedCategory(cat))}
                  className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition-colors ${
                    selectedCategory === cat
                      ? "bg-green-100 text-green-700 font-semibold"
                      : ""
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <p className="font-semibold mb-2">Price Range</p>
            <div className="space-y-2">
              {[
                { value: "0-4150", label: "₹0 - ₹4,150" },
                { value: "4150-8300", label: "₹4,150 - ₹8,300" },
                { value: "8300+", label: "₹8,300+" },
              ].map((range) => (
                <label key={range.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value={range.value}
                    checked={selectedPrice === range.value}
                    onChange={(e) => dispatch(setSelectedPrice(e.target.value))}
                    className="mr-2"
                  />
                  {range.label}
                </label>
              ))}
              <button
                onClick={() => dispatch(setSelectedPrice(""))}
                className="text-sm text-gray-500 hover:text-gray-700 mt-2"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((post) => (
                <ProductCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found</p>
              <button
                onClick={() => {
                  dispatch(setSelectedCategory("All"));
                  dispatch(setSelectedPrice(""));
                }}
                className="mt-4 text-green-600 hover:text-green-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
