
import { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";

function MyOrders({ onHomeClick }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedProducts, setExpandedProducts] = useState({});
  const { token } = useAuth();

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      setLoading(true);

      try {
        const response = await fetch("https://puja-bazar.onrender.com/api/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(data.orders);
      } catch (error) {
        console.error("Fetch Orders Error:", error);
        alert("Unable to fetch orders!");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  // Cancel Order
  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch(
        `https://puja-bazar.onrender.com/api/orders/${orderId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to cancel order");
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.orderId === orderId ? data.order : order
        )
      );

      alert("Your order has been cancelled!");
    } catch (error) {
      console.error("Cancel Order Error:", error);
      alert(error.message);
    }
  };

  // Expand Product Details
  const toggleProductDetails = (key) => {
    setExpandedProducts((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  // Order Status Styling
 const getStatusStyle = (status) => {
  if (status === "Cancelled") {
    return "bg-red-100 text-red-700";
  }

  if (status === "Delivered") {
    return "bg-green-100 text-green-700";
  }

  if (status === "Processing") {
    return "bg-blue-100 text-blue-700";
  }

  if (status === "Order Placed") {
    return "bg-green-100 text-green-700";
  }

  return "bg-gray-100 text-gray-700";
};

  // Search Orders
  const filteredOrders = orders.filter((order) => {
    const search = searchTerm.toLowerCase();

    return (
      order.orderId?.toLowerCase().includes(search) ||
      order.items?.some((product) =>
        product.name?.toLowerCase().includes(search)
      )
    );
  });

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-wider text-orange-600">
              Your Shopping History
            </p>

            <h1 className="mt-2 text-3xl font-bold text-orange-950 sm:text-4xl">
              My Orders
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Check your orders and their current status.
            </p>
          </div>

          <button
            onClick={onHomeClick}
            className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Continue Shopping
          </button>
        </div>

        {/* Search */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <input
            type="text"
            placeholder="Search by product name or order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl bg-white p-10 text-center text-gray-500">
            Loading your orders...
          </div>
        )}

        {/* Empty Orders */}
        {!loading && orders.length === 0 && (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <div className="text-5xl">📦</div>

            <h2 className="mt-5 text-xl font-bold text-orange-950">
              No Orders Yet!
            </h2>

            <p className="mt-2 text-gray-500">
              Explore our products and place your first order.
            </p>

            <button
              onClick={onHomeClick}
              className="mt-6 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* No Search Results */}
        {!loading && orders.length > 0 && filteredOrders.length === 0 && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-3xl">🔍</p>

            <h2 className="mt-3 font-bold text-gray-800">
              No matching orders found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try searching with another product name or Order ID.
            </p>
          </div>
        )}

        {/* Orders List */}
        {!loading && filteredOrders.length > 0 && (
          <div className="space-y-5">
            <p className="text-sm font-medium text-gray-600">
              {filteredOrders.length}{" "}
              {filteredOrders.length === 1 ? "Order" : "Orders"} Found
            </p>

            {filteredOrders.map((order) => {
              const status = order.status || "Order Placed";

              return (
                <div
                  key={order.orderId}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                >
                  {/* Order Information */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3 sm:px-6">
                    <div>
                      <p className="text-xs text-gray-500">ORDER ID</p>

                      <p className="mt-1 break-all text-sm font-bold text-gray-800">
                        {order.orderId}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">ORDER DATE</p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {order.orderDate}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">ORDER TOTAL</p>

                      <p className="mt-1 font-bold text-orange-700">
                        ₹{Number(order.totalAmount).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Product Rows */}
                  <div className="divide-y divide-gray-100">
                    {order.items.map((product, index) => {
                      const productKey = `${order.orderId}-${product.id || index}`;
                      const isExpanded = !!expandedProducts[productKey];

                      return (
                        <div key={productKey}>
                          {/* Product Information */}
                          <div className="flex items-start gap-4 p-4 sm:items-center sm:p-5">

                            {/* Product Image */}
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-50">
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="h-full w-full object-contain"
                                />
                              ) : (
                                <span className="text-3xl">🪔</span>
                              )}
                            </div>

                            {/* Product Details */}
                            <div className="min-w-0 flex-1">
                              <button
                                onClick={() =>
                                  toggleProductDetails(productKey)
                                }
                                className="break-words text-left font-semibold text-gray-800 hover:text-orange-700"
                              >
                                {product.name}
                              </button>

                              <p className="mt-1 text-sm text-gray-500">
                                Quantity: {product.quantity}
                              </p>

                              <p className="mt-1 font-bold text-orange-700">
                                ₹{product.price * product.quantity}
                              </p>

                              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                <span
                                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(status)}`}
                                >
                                  {status}
                                </span>

                                <button
                                  onClick={() =>
                                    toggleProductDetails(productKey)
                                  }
                                  className="text-sm font-semibold text-orange-700 hover:underline"
                                >
                                  {isExpanded
                                    ? "Hide Details ↑"
                                    : "View Details ↓"}
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Expanded Product Details */}
                          {isExpanded && (
                            <div className="border-t border-orange-100 bg-orange-50/60 p-5">
                              <h3 className="font-bold text-orange-950">
                                Order Details
                              </h3>

                              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {/* Delivery Address */}
                                <div className="rounded-xl bg-white p-4">
                                  <h4 className="font-semibold text-gray-800">
                                    Delivery Address
                                  </h4>

                                  {order.deliveryAddress ? (
                                    <div className="mt-3 space-y-1 text-sm text-gray-600">
                                      <p className="font-semibold text-gray-800">
                                        {order.deliveryAddress.fullName}
                                      </p>

                                      <p>
                                        {order.deliveryAddress.mobileNumber}
                                      </p>

                                      <p>
                                        {order.deliveryAddress.streetAddress}
                                      </p>

                                      <p>
                                        {order.deliveryAddress.city},{" "}
                                        {order.deliveryAddress.state} -{" "}
                                        {order.deliveryAddress.pinCode}
                                      </p>
                                    </div>
                                  ) : (
                                    <p className="mt-2 text-sm text-gray-500">
                                      Address not available.
                                    </p>
                                  )}
                                </div>

                                {/* Price Details */}
                                <div className="rounded-xl bg-white p-4">
                                  <h4 className="font-semibold text-gray-800">
                                    Price Details
                                  </h4>

                                  <div className="mt-3 space-y-3 text-sm">
                                    <div className="flex justify-between text-gray-600">
                                      <span>Subtotal</span>
                                      <span>
                                        ₹{Number(order.subtotal ?? 0).toFixed(2)}
                                      </span>
                                    </div>

                                    <div className="flex justify-between text-green-600">
                                      <span>Discount</span>
                                      <span>
                                        -₹{Number(order.discount ?? 0).toFixed(2)}
                                      </span>
                                    </div>

                                    <div className="flex justify-between text-gray-600">
                                      <span>Delivery Fee</span>
                                      <span>
                                        ₹{Number(order.deliveryFee ?? 0).toFixed(2)}
                                      </span>
                                    </div>

                                    <div className="flex justify-between border-t pt-3 font-bold text-orange-700">
                                      <span>Total Amount</span>
                                      <span>
                                        ₹{Number(order.totalAmount).toFixed(2)}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Cancel Order */}
                  {status === "Order Placed" && (
                    <div className="flex justify-end border-t border-gray-100 p-4">
                      <button
                        onClick={() => handleCancelOrder(order.orderId)}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrders;
