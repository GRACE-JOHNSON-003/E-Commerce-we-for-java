import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem"
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { formatPrice } from "../utils/currency";

const Cart = () => {
  const {cart} = useSelector((state) => state)
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();

  useEffect( () => {
    if (cart && Array.isArray(cart) && cart.length > 0) {
      const total = cart.reduce((acc, curr) => {
        if (curr && typeof curr.price === 'number') {
          return acc + curr.price;
        }
        return acc;
      }, 0);
      setTotalAmount(total);
    } else {
      setTotalAmount(0);
    }
  }, [cart])

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error("Please login to proceed with checkout");
      navigate("/login");
      return;
    }
    navigate("/payment");
  }

  const cartItems = cart && Array.isArray(cart) ? cart : [];

  return (
    <div className="w-full max-w-[1000px] mx-auto pt-4 relative">
      {
        cartItems.length > 0 ? 
        (<div className="flex justify-between">
          <div className="mt-16">
            {
              cartItems.map((item, index) => (
                <CartItem key={item?.id || index} item={item} />
              ))
            }
          </div>
          <div className="mt-32 flex flex-col justify-between h-[500px] ml-8">
            <div>
              <div className="uppercase text-green-700 font-semibold">Your Cart</div>
              <div className="uppercase text-green-700 font-bold text-4xl">Summary</div>
              <p className="mt-3 font-bold">
                <span>Total Item: {cartItems.length}</span>
              </p>
            </div>

            <div>
              <p className="">Total Amount: <span className="font-bold">{formatPrice(totalAmount)}</span></p>
              <button 
                onClick={handleCheckout}
                className="mt-2 bg-green-700 hover:bg-green-600 w-full text-white py-2 rounded-md transition duration-200"
              >
                {isAuthenticated ? "Proceed to Payment" : "Login to Checkout"}
              </button>
            </div>
            
          </div>
        </div>) :

        (<div className="h-screen flex justify-center items-center flex-col">
          <h1>Your cart is Empty</h1>
          <Link to="/">
            <button className="bg-green-700 py-3 px-8 mt-3 rounded-lg text-white">
              Shop Now
            </button>
          </Link>
        </div>)
      }


    </div>
  );
};

export default Cart;


