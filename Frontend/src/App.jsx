import HeroSection from "./components/home/HeroSection";
import Navbar from "./components/layout/Navbar";
import BenefitsSection from "./components/home/BenefitsSection";
import FestivalCategories from "./components/home/FestivalCategories";
import FeaturedProducts from "./components/home/FeaturedProducts";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { useState, useEffect } from "react";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [orderId, setOrderId] = useState("");
  const [pendingSection, setPendingSection] = useState("");

  useEffect(() => {
    if (currentPage === "home" && pendingSection) {
      document.getElementById(pendingSection)?.scrollIntoView({
        behavior: "smooth",
      });

      setPendingSection("");
    }
  }, [currentPage, pendingSection]);

  const handleSectionClick = (sectionId) => {
    if (currentPage === "home") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      setPendingSection(sectionId);
      setCurrentPage("home");
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-orange-50">
        <Navbar
          onCartClick={() => setCurrentPage("cart")}
          onHomeClick={() => setCurrentPage("home")}
          onMyOrdersClick={() => setCurrentPage("myorders")}
          onLoginClick={() => setCurrentPage("login")}
          onSignupClick={() => setCurrentPage("signup")}
          onSectionClick={handleSectionClick}
        />
        
        <main className="w-full">
          {currentPage === "login" ? (
            <Login
              onSignupClick={() => setCurrentPage("signup")}
              onLoginSuccess={() => setCurrentPage("home")}
            />
          ) : currentPage === "signup" ? (
            <Signup onLoginClick={() => setCurrentPage("login")} />
          ) : currentPage === "home" ? (
            <>
              <HeroSection />
              <BenefitsSection />
              <FestivalCategories />
              <FeaturedProducts
                onCartClick={() => setCurrentPage("cart")}
                onLoginClick={() => setCurrentPage("login")}
              />
            </>
          ) : currentPage === "cart" ? (
            <Cart
              onHomeClick={() => setCurrentPage("home")}
              onPlaceOrder={() => setCurrentPage("checkout")}
            />
          ) : currentPage === "checkout" ? (
            <Checkout
              onOrderSuccess={(id) => {
                setOrderId(id);
                setCurrentPage("success");
              }}
            />
          ) : currentPage === "myorders" ? (
            <MyOrders onHomeClick={() => setCurrentPage("home")} />
          ) : (
            <OrderSuccess
              orderId={orderId}
              onHomeClick={() => setCurrentPage("home")}
            />
          )}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
