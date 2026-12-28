
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import useAuth from "../../hooks/useAuth";

function Navbar({
  onCartClick,
  onHomeClick,
  onMyOrdersClick,
  onLoginClick,
  onSignupClick,
  onSectionClick,
}) {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = (callback) => {
    callback();
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white px-4 py-4 shadow-sm md:px-8 md:py-5">
      <div className="flex items-center justify-between">
        <h1
          onClick={() => handleMenuClick(onHomeClick)}
          className="cursor-pointer text-2xl font-bold text-orange-800"
        >
          Puja Bazar
        </h1>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-orange-800 hover:bg-orange-50 md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } flex-col items-stretch gap-4 pt-4 md:flex md:flex-row md:items-center md:justify-end md:gap-6 md:pt-0`}
      >
        <button
          onClick={() => handleMenuClick(onHomeClick)}
          className="text-orange-700 hover:text-orange-600"
        >
          Home
        </button>

        <button
          onClick={() =>
            handleMenuClick(() => onSectionClick("festivals"))
          }
          className="text-gray-700 hover:text-orange-600"
        >
          Festivals
        </button>

        <button
          onClick={() =>
            handleMenuClick(() => onSectionClick("puja-kits"))
          }
          className="text-gray-700 hover:text-orange-600"
        >
          Puja Kits
        </button>

        <button
          onClick={() =>
            handleMenuClick(() => onSectionClick("all-items"))
          }
          className="text-gray-700 hover:text-orange-600"
        >
          All Items
        </button>

        <button
          onClick={() =>
            handleMenuClick(() => onSectionClick("about"))
          }
          className="text-gray-700 hover:text-orange-600"
        >
          About
        </button>

        <button
          onClick={() => handleMenuClick(onMyOrdersClick)}
          className="text-gray-700 hover:text-orange-600"
        >
          My Orders
        </button>

        <button
          onClick={() => handleMenuClick(onCartClick)}
          className="font-semibold text-orange-700 hover:text-orange-600"
        >
          Cart ({cartItems.length})
        </button>

        {user ? (
          <>
            <span className="font-medium text-orange-800">
              Hi, {user.name}
            </span>

            <button
              onClick={() => {
                logout();
                handleMenuClick(onHomeClick);
              }}
              className="rounded-lg bg-red-50 px-4 py-2 text-red-600 hover:bg-red-100"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => handleMenuClick(onLoginClick)}
              className="text-orange-700 hover:text-orange-600"
            >
              Login
            </button>

            <button
              onClick={() => handleMenuClick(onSignupClick)}
              className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
            >
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
