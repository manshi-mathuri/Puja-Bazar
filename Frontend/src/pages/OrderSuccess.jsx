
function OrderSuccess({ orderId, onHomeClick }) {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-orange-50 px-4 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-orange-100 bg-white p-6 text-center shadow-lg sm:p-10">

        {/* Success Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl font-bold text-green-600">
          ✓
        </div>

        {/* Heading */}
        <p className="mt-7 font-semibold uppercase tracking-widest text-green-600">
          Order Confirmed
        </p>

        <h1 className="mt-3 text-2xl font-bold text-orange-950 sm:text-3xl">
          Order Placed Successfully!
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-7 text-gray-600">
          Thank you for shopping with Puja Bazar. Your order has been
          received successfully. We appreciate your trust!
        </p>

        {/* Order ID */}
        <div className="mt-8 rounded-2xl border border-orange-100 bg-orange-50 p-5">
          <p className="text-sm font-medium text-gray-600">
            Your Order ID
          </p>

          <p className="mt-2 break-all text-xl font-bold tracking-wide text-orange-700 sm:text-2xl">
            {orderId}
          </p>
        </div>

        {/* Delivery Message */}
        <div className="mt-6 flex items-center justify-center gap-3 rounded-xl bg-green-50 p-4 text-left">
          <span className="text-2xl">📦</span>

          <p className="text-sm leading-6 text-green-800">
            Your order is being prepared. You can track its status in My Orders.
          </p>
        </div>

        {/* Continue Shopping */}
        <button
          onClick={onHomeClick}
          className="mt-8 w-full rounded-xl bg-orange-600 px-6 py-3.5 font-bold text-white transition duration-300 hover:bg-orange-700 active:scale-95"
        >
          CONTINUE SHOPPING →
        </button>

        <p className="mt-5 text-xs text-gray-400">
          Thank you for choosing Puja Bazar 🙏
        </p>
      </div>
    </section>
  );
}

export default OrderSuccess;
