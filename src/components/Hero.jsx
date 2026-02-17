import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-green-600 via-green-700 to-slate-900 text-white overflow-hidden">
      {/* Animated background gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-green-300/15 rounded-full blur-3xl animate-float-slow" />
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content - staggered entrance */}
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight opacity-0 animate-fade-in-up">
              Shop Smarter with
              <span className="block text-green-300 mt-2">RGJBD-COMMERCE</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 opacity-0 animate-fade-in-up-delay-1">
              Discover amazing products from A to Z. Everything you need, all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0 animate-fade-in-up-delay-2">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-700 font-semibold rounded-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 shadow-lg hover:shadow-xl active:scale-100"
              >
                <ShoppingBag className="mr-2 w-5 h-5" />
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-700 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
              >
                Explore Products
              </Link>
            </div>
            
            {/* Stats - staggered */}
            <div className="mt-12 grid grid-cols-3 gap-6 opacity-0 animate-fade-in-up-delay-3">
              <div className="group">
                <div className="text-3xl font-bold transition-transform duration-300 group-hover:scale-110">149+</div>
                <div className="text-sm text-green-200">Products</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold transition-transform duration-300 group-hover:scale-110">6</div>
                <div className="text-sm text-green-200">Categories</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold transition-transform duration-300 group-hover:scale-110">24/7</div>
                <div className="text-sm text-green-200">Support</div>
              </div>
            </div>
          </div>

          {/* Right Image/Illustration - float + slide in */}
          <div className="hidden md:block opacity-0 animate-slide-in-right">
            <div className="relative animate-float-slow">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-2xl transform rotate-6 opacity-20 transition-transform duration-500 hover:rotate-12" />
              <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:shadow-2xl">
                <ShoppingBag className="w-64 h-64 mx-auto text-white/30 transition-transform duration-500 hover:scale-110" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 animate-fade-in-up-delay-4">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
