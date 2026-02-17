import { ShoppingBag, Users, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About RGJBD-COMMERCE</h1>
          <p className="text-xl text-green-100">
            Your trusted e-commerce platform for all your shopping needs
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            At RGJBD-COMMERCE, we're committed to providing you with the best shopping
            experience. From electronics to fashion, home goods to sports equipment,
            we offer a wide variety of products from A to Z, all in one convenient place.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Wide Selection</h3>
            <p className="text-gray-600">
              149+ products across 6 categories
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Quality Assured</h3>
            <p className="text-gray-600">
              Only the best products for our customers
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Customer First</h3>
            <p className="text-gray-600">
              Your satisfaction is our priority
            </p>
          </div>
          <div className="text-center">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
            <p className="text-gray-600">
              We're here whenever you need us
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            RGJBD-COMMERCE was founded with a simple vision: to make online shopping
            easier, faster, and more enjoyable. We started as a small team of
            passionate developers and designers who wanted to create an e-commerce
            platform that truly puts the customer first.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we're proud to offer a comprehensive selection of products
            across multiple categories, all with competitive prices and excellent
            customer service. Our commitment to quality and innovation drives
            everything we do.
          </p>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-600">support@rgjbd-commerce.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-600">1-800-RGJBD-COMMERCE</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-gray-600">
                123 Shopping Street<br />
                E-Commerce City, EC 12345
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Hours</h3>
              <p className="text-gray-600">
                Monday - Friday: 9 AM - 6 PM<br />
                Saturday - Sunday: 10 AM - 4 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
