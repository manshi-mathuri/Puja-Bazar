
import { createContext, useContext, useState } from "react";
import { AuthContext } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useContext(AuthContext);

  // Har user ka separate cart
  const [userCarts, setUserCarts] = useState(() => {
    const savedCarts = localStorage.getItem("userCarts");
    return savedCarts ? JSON.parse(savedCarts) : {};
  });

  // Logged-in user ki ID
  const userId = user?.id || user?._id;

  // Current user ka cart
  const cartItems = userId ? userCarts[userId] || [] : [];

  // Cart update karne ka common function
  const setCartItems = (updatedItems) => {
    if (!userId) return;

    setUserCarts((previousCarts) => {
      const currentItems = previousCarts[userId] || [];

      const newItems =
        typeof updatedItems === "function"
          ? updatedItems(currentItems)
          : updatedItems;

      const updatedCarts = {
        ...previousCarts,
        [userId]: newItems,
      };

      localStorage.setItem("userCarts", JSON.stringify(updatedCarts));

      return updatedCarts;
    });
  };

  // Add product
  const addToCart = (product) => {
   if (!userId) {
  return false;
}

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });

    return true;
  };

  const increaseQuantity = (productId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
