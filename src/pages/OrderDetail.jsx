import { useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MapPin, Package, CreditCard, ArrowLeft } from "lucide-react";
import { formatPrice } from "../utils/currency";

const OrderDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const orders = useSelector((state) => state.orders?.list ?? []);
  const safeOrders = Array.isArray(orders) ? orders : [];
  const order = safeOrders.find((o) => o.id === orderId);

  if (!isAuthenticated || !user) {
    navigate("/login");
    return null;
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900/40 flex items-center justify-center px-4">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Order not found</h2>
          <p className="text-gray-500 dark:text-slate-400 mb-6">This order may not exist or was placed from another account.</p>
          <Link to="/orders" className="text-green-600 dark:text-green-400 font-semibold hover:underline">
            Back to Order History
          </Link>
        </div>
      </div>
    );
  }

  const items = order.items ?? [];
  const address = order.address ?? {};

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900/40 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400 mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Order History
        </Link>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{order.id}</h1>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
                Placed on {order.date ? new Date(order.date).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" }) : "—"}
              </p>
              <span className={`inline-block mt-2 text-sm font-medium px-3 py-1 rounded-full ${
                order.status === "Delivered"
                  ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                  : order.status === "Shipped"
                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
              }`}>
                {order.status ?? "Placed"}
              </span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatPrice(typeof order.total === "number" ? order.total : 0)}
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-400">Total</p>
            </div>
          </div>

          {/* Items */}
          <div className="p-6 border-b border-gray-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" />
              Items ({items.length})
            </h2>
            <ul className="space-y-4">
              {items.map((item, index) => (
                <li
                  key={item?.id ?? index}
                  className="flex gap-4 p-4 rounded-lg bg-gray-50 dark:bg-slate-700/30 border border-gray-100 dark:border-slate-600/50"
                >
                  <img
                    src={item?.image || ""}
                    alt={item?.title || "Product"}
                    className="w-20 h-20 object-contain rounded-lg bg-white dark:bg-slate-600"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/80"; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white line-clamp-2">{item?.title ?? "Product"}</p>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
                      Qty: {typeof item?.quantity === "number" ? item.quantity : 1}
                    </p>
                  </div>
                  <p className="font-semibold text-green-600 dark:text-green-400 shrink-0">
                    {formatPrice(typeof item?.price === "number" ? (item.price * (item.quantity ?? 1)) : 0)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping address */}
          <div className="p-6 border-b border-gray-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Shipping Address
            </h2>
            <div className="text-gray-600 dark:text-slate-300 text-sm space-y-1">
              <p>{address.fullName}</p>
              <p>{address.street}</p>
              <p>{address.city}, {address.state} {address.zipCode}</p>
              <p>{address.country}</p>
              <p className="pt-2">Phone: {address.phone}</p>
              <p>Email: {address.email}</p>
            </div>
          </div>

          {/* Payment & totals */}
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Payment & Summary
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
              Method: {order.paymentMethod === "upi" ? "UPI / QR Code" : "Credit/Debit Card"}
            </p>
            <div className="space-y-2 text-sm">
              {typeof order.subtotal === "number" && (
                <div className="flex justify-between text-gray-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
              )}
              {typeof order.shipping === "number" && (
                <div className="flex justify-between text-gray-600 dark:text-slate-400">
                  <span>Shipping</span>
                  <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
                </div>
              )}
              {typeof order.tax === "number" && (
                <div className="flex justify-between text-gray-600 dark:text-slate-400">
                  <span>Tax</span>
                  <span>{formatPrice(order.tax)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-slate-600">
                <span className="text-gray-900 dark:text-white">Total</span>
                <span className="text-green-600 dark:text-green-400">
                  {formatPrice(typeof order.total === "number" ? order.total : 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
