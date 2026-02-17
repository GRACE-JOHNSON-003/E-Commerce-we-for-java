import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { remove } from "../redux/Slices/CartSlice";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/currency";

const Payment = () => {
  const { cart } = useSelector((state) => state);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const [totalAmount, setTotalAmount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const qrCode = "/qr-code.png"; // QR code image path
  const upiId = "rohitpro340@oksbi"; // UPI ID for payment

  useEffect(() => {
    setIsLoading(true);
    
    // Check authentication
    if (!isAuthenticated || !user) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    // Check cart
    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty");
      navigate("/cart");
      return;
    }

    // Calculate total
    try {
      const total = cart.reduce((acc, curr) => {
        if (!curr || typeof curr.price !== 'number') {
          console.warn("Invalid cart item:", curr);
          return acc;
        }
        return acc + curr.price;
      }, 0);
      setTotalAmount(total);
    } catch (error) {
      console.error("Error calculating total:", error);
      toast.error("Error calculating total amount");
      navigate("/cart");
      return;
    }

    setIsLoading(false);
  }, [cart, user, isAuthenticated, navigate]);

  const handlePaymentComplete = () => {
    toast.success("Payment successful! Order placed.");
    // Clear cart after successful payment
    cart.forEach((item) => {
      dispatch(remove(item.id));
    });
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className={theme === 'dark' ? 'text-white' : 'text-gray-600'}>Loading...</p>
        </div>
      </div>
    );
  }

  // Safety check
  if (!isAuthenticated || !user || !cart || cart.length === 0) {
    return null;
  }

  const bgClass = theme === 'dark' 
    ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
    : 'bg-gradient-to-br from-gray-50 to-gray-100';
  const cardClass = theme === 'dark' 
    ? 'bg-slate-800 border-slate-700' 
    : 'bg-white border-gray-200';
  const textClass = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const textMutedClass = theme === 'dark' ? 'text-slate-400' : 'text-gray-600';
  const innerCardClass = theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50';

  return (
    <div className={`min-h-screen ${bgClass} py-12 px-4`}>
      <div className="max-w-4xl mx-auto">
        <div className={`${cardClass} rounded-lg shadow-xl border p-8`}>
          <h1 className={`text-3xl font-bold ${textClass} mb-2`}>Payment</h1>
          <p className={`${textMutedClass} mb-8`}>Complete your purchase</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className={`${innerCardClass} rounded-lg p-6`}>
              <h2 className={`text-xl font-semibold ${textClass} mb-4`}>Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                {cart && cart.length > 0 ? (
                  cart.map((item, index) => (
                    <div key={item.id || index} className={`flex items-center justify-between ${textMutedClass}`}>
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image || '/placeholder.png'}
                          alt={item.title || 'Product'}
                          className="w-12 h-12 object-contain rounded"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100';
                          }}
                        />
                        <span className="text-sm truncate max-w-[200px]">{item.title || 'Product'}</span>
                      </div>
                      <span className="font-semibold">{formatPrice(item.price || 0)}</span>
                    </div>
                  ))
                ) : (
                  <p className={textMutedClass}>No items in cart</p>
                )}
              </div>

              <div className={`border-t ${theme === 'dark' ? 'border-slate-600' : 'border-gray-300'} pt-4`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={textMutedClass}>Total Items:</span>
                  <span className={`${textClass} font-semibold`}>{cart.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`${textMutedClass} text-lg`}>Total Amount:</span>
                  <span className="text-green-500 font-bold text-2xl">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* QR Code Payment */}
            <div className={`${innerCardClass} rounded-lg p-6`}>
              <h2 className={`text-xl font-semibold ${textClass} mb-4`}>Scan QR Code to Pay</h2>
              
              <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center mb-6">
                <img
                  src={qrCode}
                  alt="Payment QR Code"
                  className="w-full max-w-xs h-auto object-contain rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x300?text=QR+Code';
                    console.error("QR code image not found");
                  }}
                />
                <div className="mt-4 text-center">
                  <p className="text-gray-600 text-sm font-medium mb-1">Pay to: ROHIT . A</p>
                  <p className="text-gray-500 text-xs">UPI ID: {upiId}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-200'} rounded-lg p-4`}>
                  <p className={`${textMutedClass} text-sm mb-2 font-semibold`}>Payment Instructions:</p>
                  <ol className={`list-decimal list-inside ${textMutedClass} text-sm space-y-1`}>
                    <li>Open your UPI payment app (Google Pay, PhonePe, Paytm, etc.)</li>
                    <li>Scan the QR code above</li>
                    <li>Enter the amount: <span className="text-green-500 font-semibold">{formatPrice(totalAmount)}</span></li>
                    <li>Verify the recipient: <span className={textClass}>ROHIT . A</span></li>
                    <li>Complete the payment</li>
                    <li>Click "Payment Complete" below after successful payment</li>
                  </ol>
                  <div className={`mt-3 pt-3 border-t ${theme === 'dark' ? 'border-slate-500' : 'border-gray-400'}`}>
                    <p className={`${textMutedClass} text-xs`}>
                      <span className="font-semibold">UPI ID:</span> <span className="text-green-500">{upiId}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handlePaymentComplete}
                  className="w-full bg-green-700 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
                >
                  Payment Complete
                </button>

                <button
                  onClick={() => navigate("/cart")}
                  className={`w-full ${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-gray-600 hover:bg-gray-500'} text-white font-semibold py-2 px-4 rounded-lg transition duration-200`}
                >
                  Back to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
