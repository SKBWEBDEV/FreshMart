import { useApp } from "./context/AppContext";
import { Navbar } from "./components/layout/Navber";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { ShopPage } from "./pages/ShopPage";
import { Toast } from "./components/common/Helpers";

// পেজ ফাইলগুলোর সঠিক ইমপোর্ট 
import AboutPage from "./pages/AboutPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FAQsPage from "./pages/FAQsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import SignInPage from "./pages/SignInPage.jsx";
import { ProductPage } from "./pages/ProductPage.jsx";
import { WishlistPage } from "./pages/WishlistPage.jsx";
import { CheckoutPage } from "./pages/CheckoutPage.jsx"; // { CheckoutPage } একদম পারফেক্ট কাজ করবে এখন
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { NewsletterPage } from "./pages/NewsletterPage.jsx";

export default function App() {
  const { page, toast, setToast } = useApp();

  // সাইন-ইন বা সাইন-আপ পেজে থাকলে নেভবার ও ফুটার হাইড থাকবে
  const showLayout = page !== "signin" && page !== "signup";

  const renderPage = () => {
    switch (page) {
      case "home": 
        return <HomePage />;
      case "shop": 
        return <ShopPage />;
      case "about": 
        return <AboutPage />;
      case "blog": 
        return <BlogPage />;
      case "contact": 
        return <ContactPage />;
      case "faqs": 
        return <FAQsPage />;
      case "product": 
        return <ProductPage />;
      case "cart": 
        return <CartPage />;
      case "wishlist": 
        return <WishlistPage />;
      case "checkout": 
        return <CheckoutPage />;
      case "dashboard": 
        return <DashboardPage />;
        case "newsletter": 
        return <NewsletterPage />;
      case "signin": 
        return <SignInPage />;
      default: 
        return <NotFoundPage />; 
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans relative">
      {showLayout && <Navbar />}
      
      <main>{renderPage()}</main>
      
      {showLayout && <Footer />}

      {/* গ্লোবাল টোস্ট নোটিফিকেশন */}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
  );
}