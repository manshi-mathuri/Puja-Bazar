
import DiyaImage from "../../assets/images/Diya.png";
import IncenseImage from "../../assets/images/incenseStick.png";
import KalashImage from "../../assets/images/Kalash.png";
import PujaThaliImage from "../../assets/images/Puja-Thali.png";
import { useCart } from "../../context/CartContext";

const products = [
  {
    id: 1,
    name: "Brass Diya",
    price: 199,
    category: "Diwali",
    image: DiyaImage,
  },
  {
    id: 2,
    name: "Puja Thali",
    price: 499,
    category: "Daily Puja",
    image: PujaThaliImage,
  },
  {
    id: 3,
    name: "Incense Sticks",
    price: 99,
    category: "Daily Puja",
    image: IncenseImage,
  },
  {
    id: 4,
    name: "Puja Kalash",
    price: 299,
    category: "Puja Essentials",
    image: KalashImage,
  },
];

function FeaturedProducts({ onCartClick, onLoginClick }) {
  const { cartItems, addToCart } = useCart();

  return (
    <section
      id="puja-kits"
      className="bg-orange-50 px-4 py-16 md:px-8 md:py-20"
    >
      <div id="all-items"></div>

      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-wider text-orange-600">
            Handpicked for Your Worship
          </p>

          <h2 className="mt-3 text-3xl font-bold text-orange-950 sm:text-4xl">
            Featured Puja Essentials
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Discover essentials for your everyday puja and festivals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden bg-orange-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {product.category}
                </span>

                <h3 className="mt-3 text-lg font-bold text-orange-950">
                  {product.name}
                </h3>

                <p className="mt-2 text-xl font-bold text-gray-900">
                  ₹{product.price}
                </p>

                <button
                  className="mt-5 w-full rounded-xl bg-orange-600 px-4 py-3 font-semibold text-white transition duration-300 hover:bg-orange-700 active:scale-95"
                  onClick={() => {
                    const existingItem = cartItems.find(
                      (item) => item.id === product.id,
                    );

                    const added = addToCart(product);

                    if (!added) {
                      onLoginClick();
                      return;
                    }

                    if (existingItem) {
                      onCartClick();
                    }
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;
