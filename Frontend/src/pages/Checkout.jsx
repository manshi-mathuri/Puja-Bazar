
import { useState } from "react";
import { useCart } from "../context/CartContext";
import useAuth from "../hooks/useAuth";

function Checkout({ onOrderSuccess }) {
  const { cartItems, setCartItems } = useCart();
  const { token } = useAuth();

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: "",
    mobileNumber: "",
    streetAddress: "",
    city: "",
    pinCode: "",
    state: "",
  });

  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const discount = subtotal * 0.1;
  const deliveryFee = subtotal >= 499 ? 0 : 40;
  const finalAmount = subtotal - discount + deliveryFee;

  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setDeliveryAddress((previousAddress) => ({
      ...previousAddress,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!token) {
      alert("Please login before placing an order.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (isPlacingOrder) return;

    setIsPlacingOrder(true);

    const orderId = "PB" + Date.now();

    const newOrder = {
      orderId,
      items: [...cartItems],
      subtotal,
      discount,
      deliveryFee,
      totalAmount: finalAmount,
      orderDate: new Date().toLocaleString(),
      status: "Order Placed",
      deliveryAddress,
    };

    try {
      const response = await fetch("https://puja-bazar.onrender.com/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newOrder),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      setCartItems([]);
      onOrderSuccess(orderId);
    } catch (error) {
      console.error("Order Error:", error);
      alert("Unable to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-orange-200 bg-orange-50/30 px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

  return (
    <section className="min-h-screen bg-orange-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8 text-center sm:text-left">
          <p className="font-semibold uppercase tracking-widest text-orange-600">
            Almost There!
          </p>

          <h1 className="mt-2 text-3xl font-bold text-orange-950 sm:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            Just a few more details and your puja essentials will be on their way.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.4fr_0.9fr]">

            {/* Delivery Address */}
            <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-8">

              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                  📍
                </div>

                <div>
                  <h2 className="text-xl font-bold text-orange-950">
                    Delivery Address
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                    value={deliveryAddress.fullName}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="10-digit mobile number"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    title="Please enter a valid 10-digit mobile number"
                    value={deliveryAddress.mobileNumber}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

                {/* Street Address */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    House No. / Street Address
                  </label>

                  <input
                    type="text"
                    name="streetAddress"
                    placeholder="Enter your complete address"
                    required
                    value={deliveryAddress.streetAddress}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

                {/* City */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    required
                    value={deliveryAddress.city}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

                {/* PIN Code */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pinCode"
                    placeholder="6-digit PIN code"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    title="Please enter a valid 6-digit PIN code"
                    value={deliveryAddress.pinCode}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

                {/* State */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    required
                    value={deliveryAddress.state}
                    onChange={handleAddressChange}
                    className={inputClass}
                  />
                </div>

              </div>
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl border border-orange-100 bg-white p-5 shadow-sm lg:sticky lg:top-6 sm:p-7">

              <div className="mb-6 flex items-center gap-3 border-b border-orange-100 pb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                  🛍️
                </div>

                <div>
                  <h2 className="text-xl font-bold text-orange-950">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {cartItems.length} different item(s) in your cart
                  </p>
                </div>
              </div>

              {/* Products */}
              <div className="space-y-4">
                {cartItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 border-b border-orange-50 pb-4"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-16 w-16 shrink-0 rounded-xl border border-orange-100 object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-3xl">
                        🪔
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-gray-800">
                        {product.name}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        ₹{product.price} × {product.quantity}
                      </p>
                    </div>

                    <p className="shrink-0 font-bold text-orange-800">
                      ₹{product.price * product.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Details */}
              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Discount (10%)</span>
                  <span className="font-semibold text-green-600">
                    -₹{discount.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-green-600">
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>

              </div>

              {/* Free Delivery Message */}
              {deliveryFee === 0 && (
                <p className="mt-5 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                  🎉 Congratulations! You got free delivery.
                </p>
              )}

              {/* Total */}
              <div className="mt-6 flex justify-between border-t border-orange-100 pt-5 text-lg font-bold text-orange-950">
                <span>Total Amount</span>
                <span>₹{finalAmount.toFixed(2)}</span>
              </div>

              {/* Place Order */}
              <button
                type="submit"
                disabled={isPlacingOrder || cartItems.length === 0}
                className="mt-7 w-full rounded-xl bg-orange-600 py-3.5 font-bold text-white shadow-md transition duration-300 hover:bg-orange-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPlacingOrder ? "PLACING ORDER..." : "PLACE ORDER →"}
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                🔒 Secure Checkout • Quality Puja Essentials
              </p>

            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Checkout;
