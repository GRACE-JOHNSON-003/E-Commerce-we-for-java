import { useEffect, useState } from "react";
import ProductSkeleton from "../components/ProductSkeleton";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { setProducts, setSelectedCategory, setSelectedPrice, updateFilteredProducts } from "../redux/Slices/CartSlice";
import { comprehensiveProducts } from "../data/productsData";
import { convertToINR } from "../utils/currency";

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  const dispatch = useDispatch();
  const { filtered, selectedCategory, selectedPrice } = useSelector((state) => state.products);

  // Load comprehensive product catalog
  useEffect(() => {
    setLoading(true);
    // Simulate loading delay for better UX
    setTimeout(() => {
      setPosts(comprehensiveProducts);
      dispatch(setProducts(comprehensiveProducts));
      dispatch(updateFilteredProducts(comprehensiveProducts));
      setLoading(false);
    }, 500);
  }, [dispatch]);

  // 🔹 Apply filters whenever category or price changes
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

    dispatch(updateFilteredProducts(filteredData));
  }, [selectedCategory, selectedPrice, posts, dispatch]);

  const uniqueCategories = ["All", ...new Set(posts.map((e) => e.category))];

  console.log(filtered)

  return (
    <div className="flex bg-gray-100 p-10 mx-auto space-x-4">
      {/* Sidebar filters */}
      <div className="w-64 p-4 rounded border-r-2 border-gray-200 bg-white shadow-sm">
        {/* Category Filter */}
        <div className="mb-6 mt-5">
          <p className="font-semibold text-lg mb-2">Category</p>
          <div className="flex flex-col mt-2 space-y-1">
            {uniqueCategories.map((cat) => (
              <button
                key={cat}
                className={`text-left px-2 py-1 rounded hover:bg-gray-200 ${selectedCategory === cat ? "bg-gray-300 font-semibold" : ""
                  }`}
                onClick={() => dispatch(setSelectedCategory(cat))}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-4">
          <p className="font-semibold text-lg mb-2">Price</p>
          <div className="flex flex-col mt-2 space-y-2">
            <label className="cursor-pointer">
              <input
                type="radio"
                name="price"
                value="0-4150"
                checked={selectedPrice === "0-4150"}
                onChange={(e) => dispatch(setSelectedPrice(e.target.value))}
                className="mr-2"
              />
              ₹0 - ₹4,150
            </label>

            <label className="cursor-pointer">
              <input
                type="radio"
                name="price"
                value="4150-8300"
                checked={selectedPrice === "4150-8300"}
                onChange={(e) => dispatch(setSelectedPrice(e.target.value))}
                className="mr-2"
              />
              ₹4,150 - ₹8,300
            </label>

            <label className="cursor-pointer">
              <input
                type="radio"
                name="price"
                value="8300+"
                checked={selectedPrice === "8300+"}
                onChange={(e) => dispatch(setSelectedPrice(e.target.value))}
                className="mr-2"
              />
              ₹8,300+
            </label>

          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="flex-1 grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <>
            {[...Array(8)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </>
        ) : filtered.length > 0 ? (
          filtered.map((post) => <ProductCard key={post.id} post={post} />)
        ) : (
          <div className="col-span-full text-center py-16">
            <p className="text-gray-500 text-lg mb-4">No products found</p>
            <button
              onClick={() => {
                dispatch(setSelectedCategory("All"));
                dispatch(setSelectedPrice(""));
              }}
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
