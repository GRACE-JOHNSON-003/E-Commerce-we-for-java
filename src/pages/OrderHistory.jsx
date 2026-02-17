import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Package, ShoppingBag, ArrowRight } from "lucide-react";
import { formatPrice } from "../utils/currency";

const OrderHistory = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const orders = useSelector((state) => state.orders?.list ?? []);
  const safeOrders = Array.isArray(orders) ? orders : [];

  if (!isAuthenticated || !user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900/40 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <Package className="w-8 h-8 text-green-600" />
          Purchase History
        </h1>
        <p className="text-gray-600 dark:text-slate-400 mb-8">
          View and track all your orders
        </p>

        {safeOrders.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-12 text-center">
            <ShoppingBag className="w-20 h-20 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No orders yet</h2>
            <p className="text-gray-500 dark:text-slate-400 mb-6">Your order history will appear here after you place an order.</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Start Shopping
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {safeOrders.map((order) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-green-500/30 dark:hover:border-green-500/30 transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Package className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{order.id}</p>
                      <p className="text-sm text-gray-500 dark:text-slate-400">
                        {order.date ? new Date(order.date).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }) : "—"}
                      </p>
                      <span className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                      }`}>
                        {order.status ?? "Placed"}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-600 dark:text-green-400">
                      {formatPrice(typeof order.total === "number" ? order.total : 0)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                      {order.items?.length ?? 0} item(s)
                    </p>
                    <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium mt-1">
                      View details
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
