import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin, CreditCard, Truck, CheckCircle } from "lucide-react";
import { addOrder } from "../redux/Slices/OrdersSlice";
import { clearCart } from "../redux/Slices/CartSlice";
import { formatPrice, convertToINR } from "../utils/currency";

const Checkout = () => {
  const { cart } = useSelector((state) => state);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
  });

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
  });

  const totalAmount = cart && Array.isArray(cart) 
    ? cart.reduce((acc, curr) => {
        if (curr && typeof curr.price === 'number') {
          return acc + curr.price;
        }
        return acc;
      }, 0)
    : 0;
  const shipping = totalAmount > 50 ? 0 : 5.99;
  const tax = totalAmount * 0.08;
  const finalTotal = totalAmount + shipping + tax;
  const qrCode = "/qr-code.png"; // QR code image path
  const upiId = "rohitpro340@oksbi"; // UPI ID for payment

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (
      address.fullName &&
      address.email &&
      address.phone &&
      address.street &&
      address.city &&
      address.state &&
      address.zipCode
    ) {
      setStep(3); // Advance to Payment step
    } else {
      toast.error("Please fill all address fields");
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (
      paymentMethod === "card" &&
      (!cardDetails.cardNumber ||
        !cardDetails.expiryDate ||
        !cardDetails.cvv ||
        !cardDetails.cardName)
    ) {
      toast.error("Please fill all payment details");
      return;
    }
    setStep(3);
    // Simulate order processing, then save order and clear cart
    const orderPayload = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: Array.isArray(cart) ? cart.map((i) => ({ id: i?.id, title: i?.title, image: i?.image, price: i?.price, quantity: 1 })) : [],
      address: { ...address },
      total: finalTotal,
      subtotal: totalAmount,
      shipping,
      tax,
      status: "Placed",
      paymentMethod,
    };
    setTimeout(() => {
      dispatch(addOrder(orderPayload));
      dispatch(clearCart());
      setStep(4);
      toast.success("Order placed successfully!");
    }, 2000);
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate("/products")}
            className="text-green-600 hover:text-green-700"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[
              { num: 1, label: "Cart", icon: Truck },
              { num: 2, label: "Address", icon: MapPin },
              { num: 3, label: "Payment", icon: CreditCard },
              { num: 4, label: "Success", icon: CheckCircle },
            ].map((stepItem, index) => {
              const Icon = stepItem.icon;
              const isActive = step >= stepItem.num;
              const isCompleted = step > stepItem.num;

              return (
                <div key={stepItem.num} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                        isActive
                          ? "bg-green-600 border-green-600 text-white"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-sm ${
                        isActive ? "text-green-600 font-semibold" : "text-gray-400"
                      }`}
                    >
                      {stepItem.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div
                      className={`w-24 h-1 mx-4 ${
                        isCompleted ? "bg-green-600" : "bg-gray-300"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
                <div className="space-y-4">
                  {cart && Array.isArray(cart) && cart.length > 0 ? (
                    cart.map((item) => (
                      <div
                        key={item?.id || Math.random()}
                        className="flex items-center gap-4 border-b pb-4"
                      >
                        <img
                          src={item?.image || '/placeholder.png'}
                          alt={item?.title || 'Product'}
                          className="w-20 h-20 object-contain"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100';
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold">{item?.title || 'Product'}</h3>
                          <p className="text-gray-600 text-sm">
                            {item?.category || 'Uncategorized'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            {formatPrice(item?.price || 0)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No items in cart</p>
                  )}
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
                >
                  Proceed to Address
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                <form onSubmit={handleAddressSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={address.fullName}
                        onChange={(e) =>
                          setAddress({ ...address, fullName: e.target.value })
                        }
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        value={address.email}
                        onChange={(e) =>
                          setAddress({ ...address, email: e.target.value })
                        }
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      value={address.phone}
                      onChange={(e) =>
                        setAddress({ ...address, phone: e.target.value })
                      }
                      className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) =>
                        setAddress({ ...address, street: e.target.value })
                      }
                      className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">City</label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) =>
                          setAddress({ ...address, city: e.target.value })
                        }
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">State</label>
                      <input
                        type="text"
                        value={address.state}
                        onChange={(e) =>
                          setAddress({ ...address, state: e.target.value })
                        }
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        value={address.zipCode}
                        onChange={(e) =>
                          setAddress({ ...address, zipCode: e.target.value })
                        }
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </form>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div>
                    <label className="block font-semibold mb-4">
                      Select Payment Method
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="payment"
                          value="card"
                          checked={paymentMethod === "card"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <CreditCard className="w-5 h-5 mr-2" />
                        Credit/Debit Card
                      </label>
                      <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="payment"
                          value="upi"
                          checked={paymentMethod === "upi"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        UPI / QR Code
                      </label>
                    </div>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block font-semibold mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardDetails.cardNumber}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cardNumber: e.target.value,
                            })
                          }
                          placeholder="1234 5678 9012 3456"
                          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          value={cardDetails.cardName}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cardName: e.target.value,
                            })
                          }
                          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-semibold mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            value={cardDetails.expiryDate}
                            onChange={(e) =>
                              setCardDetails({
                                ...cardDetails,
                                expiryDate: e.target.value,
                              })
                            }
                            placeholder="MM/YY"
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-2">CVV</label>
                          <input
                            type="text"
                            value={cardDetails.cvv}
                            onChange={(e) =>
                              setCardDetails({
                                ...cardDetails,
                                cvv: e.target.value,
                              })
                            }
                            placeholder="123"
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "upi" && (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center border-2 border-gray-200">
                        <h3 className="text-lg font-semibold mb-4">Scan QR Code to Pay</h3>
                        <img
                          src={qrCode}
                          alt="Payment QR Code"
                          className="w-full max-w-xs h-auto object-contain rounded-lg mb-4"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x300?text=QR+Code';
                            console.error("QR code image not found");
                          }}
                        />
                        <div className="text-center">
                          <p className="text-gray-600 text-sm font-medium mb-1">Pay to: ROHIT . A</p>
                          <p className="text-gray-500 text-xs">UPI ID: {upiId}</p>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700 text-sm mb-2 font-semibold">Payment Instructions:</p>
                        <ol className="list-decimal list-inside text-gray-600 text-sm space-y-1">
                          <li>Open your UPI payment app (Google Pay, PhonePe, Paytm, etc.)</li>
                          <li>Scan the QR code above</li>
                          <li>Enter the amount: <span className="text-green-600 font-semibold">{formatPrice(finalTotal)}</span></li>
                          <li>Verify the recipient: <span className="font-semibold">ROHIT . A</span></li>
                          <li>Complete the payment</li>
                          <li>Click "Place Order" below after successful payment</li>
                        </ol>
                        <div className="mt-3 pt-3 border-t border-gray-300">
                          <p className="text-gray-600 text-xs">
                            <span className="font-semibold">UPI ID:</span> <span className="text-green-600">{upiId}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
                    >
                      Place Order
                    </button>
                  </div>
                </form>
              </div>
            )}

            {step === 4 && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">Order Placed Successfully!</h2>
                <p className="text-gray-600 mb-8">
                  Thank you for your purchase. Your order will be delivered soon.
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => navigate("/products")}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={() => navigate("/")}
                    className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50"
                  >
                    Go Home
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {step < 4 && (
            <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-24">
              <h3 className="text-xl font-bold mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {cart && Array.isArray(cart) && cart.length > 0 ? (
                  cart.map((item) => (
                    <div key={item?.id || Math.random()} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate flex-1 mr-2">
                        {item?.title || 'Product'}
                      </span>
                      <span className="font-semibold">{formatPrice(item?.price || 0)}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No items</p>
                )}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span className="text-green-600">{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
