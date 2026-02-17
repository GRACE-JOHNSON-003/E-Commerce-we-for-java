import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import { comprehensiveProducts } from "../data/productsData";
import ProductCard from "../components/ProductCard";
import { ArrowRight } from "lucide-react";

const delayClasses = [
  "opacity-0 animate-fade-in-up",
  "opacity-0 animate-fade-in-up-delay-1",
  "opacity-0 animate-fade-in-up-delay-2",
  "opacity-0 animate-fade-in-up-delay-3",
  "opacity-0 animate-fade-in-up-delay-4",
  "opacity-0 animate-fade-in-up",
  "opacity-0 animate-fade-in-up-delay-1",
  "opacity-0 animate-fade-in-up-delay-2",
];

const Landing = () => {
  const featuredProducts = comprehensiveProducts.slice(0, 8);
  const categories = [
    { name: "Electronics", icon: "📱", color: "bg-blue-500" },
    { name: "Men's Clothing", icon: "👔", color: "bg-gray-500" },
    { name: "Women's Clothing", icon: "👗", color: "bg-pink-500" },
    { name: "Jewelry", icon: "💍", color: "bg-yellow-500" },
    { name: "Home & Kitchen", icon: "🏠", color: "bg-green-500" },
    { name: "Sports", icon: "⚽", color: "bg-red-500" },
  ];

  return (
    <div>
      <Hero />

      {/* Featured Products - section fade in + staggered cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 overflow-hidden dark:bg-slate-900/40">
        <div className="flex items-center justify-between mb-8 opacity-0 animate-fade-in-up">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600 dark:text-slate-300">Handpicked selections just for you</p>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold transition-all duration-300 hover:gap-3 hover:scale-105"
          >
            View All
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, i) => (
            <div key={product.id} className={delayClasses[i % delayClasses.length]}>
              <ProductCard post={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Categories Section - scale-in cards with hover lift */}
      <div className="bg-gray-50 dark:bg-slate-800/50 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center opacity-0 animate-fade-in-up">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, i) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name.toLowerCase()}`}
                className={`${category.color} text-white p-6 rounded-xl text-center opacity-0 animate-scale-in transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl`}
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="text-4xl mb-2 transition-transform duration-300 group-hover:scale-110">
                  {category.icon}
                </div>
                <div className="font-semibold">{category.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section - gradient + hover animation */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 opacity-0 animate-fade-in-up">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl mb-8 text-green-100 opacity-0 animate-fade-in-up-delay-1">
            Discover thousands of products from A to Z
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-100 opacity-0 animate-fade-in-up-delay-2"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
