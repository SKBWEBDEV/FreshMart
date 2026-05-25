import { createContext, useContext, useState, useEffect } from "react";
import { ORDERS } from "../data/mockData";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  
  // নতুন: রেজিস্টার্ড ইউজারদের লিস্ট রাখার জন্য
  const [users, setUsers] = useState([]); 
  
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const value = {
    page, setPage,
    user, setUser,
    users, setUsers, // এটি এখন সাইন-আপের জন্য ব্যবহার করা যাবে
    cart, setCart,
    wishlist, setWishlist,
    selectedProduct, setSelectedProduct,
    selectedBlog, setSelectedBlog,
    searchQuery, setSearchQuery,
    toast, setToast, showToast,
    orders: ORDERS,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);