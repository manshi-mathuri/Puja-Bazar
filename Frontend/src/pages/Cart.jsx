
import { useCart } from "../context/CartContext";

function Cart({ onHomeClick, onPlaceOrder }) {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const discount = totalPrice * 0.10;
  const deliveryFee = totalPrice >= 499 ? 0 : 40;
  const finalAmount = totalPrice - discount + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-md">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-5xl">
            🛒
          </div>

          <h2 className="mt-6 text-2xl font-bold text-orange-950">
            Your Cart is Empty!
          </h2>

          <p className="mt-3 text-gray-600">
            Looks like you haven't added anything yet.
            Explore our puja essentials and make your cart special.
          </p>

          <button
            onClick={onHomeClick}
            className="mt-6 w-full rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">

      <div className="mb-8">
        <p className="font-semibold uppercase tracking-wider text-orange-600">
          Your Shopping Bag
        </p>

        <h1 className="mt-2 text-3xl font-bold text-orange-950 sm:text-4xl">
          My Cart
        </h1>

        <p className="mt-2 text-gray-600">
          You have {cartItems.length} item(s) in your cart.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.7fr_1fr]">

        <div className="space-y-5">
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:gap-6 sm:p-5"
            >
              <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-orange-50 sm:h-28 sm:w-28 sm:shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex-1">
                <p className="text-lg font-bold text-orange-950">
                  {product.name}
                </p>

                <p className="mt-1 font-semibold text-orange-700">
                  ₹{product.price}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-3 rounded-lg border border-orange-200 px-3 py-1">
                    <button
                      onClick={() => decreaseQuantity(product.id)}
                      className="font-bold text-orange-700 hover:text-orange-900"
                    >
                      −
                    </button>

                    <span className="font-semibold text-gray-800">
                      {product.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(product.id)}
                      className="font-bold text-orange-700 hover:text-orange-900"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-sm font-semibold text-red-500 transition hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-500">
                  Subtotal
                </p>

                <p className="text-lg font-bold text-gray-900">
                  ₹{product.price * product.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-orange-100 bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <h2 className="border-b border-orange-100 pb-4 text-xl font-bold text-orange-950">
            Price Details
          </h2>

          <div className="mt-5 space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Total MRP</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Discount (10%)</span>
              <span className="font-medium text-green-600">
                -₹{discount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span className="font-medium text-green-600">
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </span>
            </div>
          </div>

          {deliveryFee === 0 && (
            <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              🎉 Congratulations! You got free delivery.
            </p>
          )}

          <div className="mt-6 flex justify-between border-t border-orange-100 pt-5 text-lg font-bold text-orange-950">
            <span>Total Amount</span>
            <span>₹{finalAmount.toFixed(2)}</span>
          </div>

          <button
            onClick={onPlaceOrder}
            className="mt-6 w-full rounded-xl bg-orange-600 py-3 font-bold text-white transition duration-300 hover:bg-orange-700 active:scale-95"
          >
            PLACE ORDER
          </button>

          <p className="mt-4 text-center text-xs text-gray-500">
            Secure checkout • Quality Puja Essentials
          </p>
        </div>

      </div>
    </section>
  );
}

export default Cart;
