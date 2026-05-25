import { useState } from "react";
import { useApp } from "../../context/AppContext";

export const Navbar = () => {
  const { page, setPage, cart, wishlist, user, setUser, searchQuery, setSearchQuery, showToast } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = cart ? cart.reduce((s, c) => s + c.qty, 0) : 0;

  const navLinks = [
    { key: "home", label: "Home" },
    { key: "shop", label: "Shop" },
    { key: "about", label: "About" },
    { key: "blog", label: "Blog" },
    { key: "contact", label: "Contact" },
    { key: "faqs", label: "FAQs" },
  ];

  const handleProtectedNavigation = (targetPage, iconName) => {
    if (!user) {
      showToast(`⚠️ Please sign in to view your ${iconName}!`);
      setPage("signin");
    } else {
      setPage(targetPage);
    }
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm">
      {/* Top Banner */}
      <div className="bg-green-600 text-white text-xs text-center py-1.5 font-medium">
        🚚 Free delivery on orders over $50 · Fresh from farm to your door!
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <div onClick={() => setPage("home")} className="flex items-center gap-2 cursor-pointer flex-shrink-0">
          <span className="text-2xl">🌿</span>
          <span className="font-black text-xl text-green-700 tracking-tight">FreshMart</span>
        </div>

        {/* Desktop Search */}
        <div className="flex-1 max-w-md hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 gap-2">
          <span>🔍</span>
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && searchQuery) { setPage("shop"); } }}
            placeholder="Search..."
            className="flex-1 bg-transparent text-sm outline-none"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(l => (
            <button
              key={l.key}
              onClick={() => setPage(l.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${page === l.key ? "bg-green-50 text-green-700" : "text-gray-600 hover:text-green-700 hover:bg-green-50"}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 ml-auto lg:ml-0">
          <button onClick={() => handleProtectedNavigation("wishlist", "Wishlist")} className="relative p-2 rounded-xl hover:bg-gray-50">
            <span>🤍</span>
            {wishlist?.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{wishlist.length}</span>}
          </button>

          <button onClick={() => handleProtectedNavigation("cart", "Cart")} className="relative p-2 rounded-xl hover:bg-gray-50">
            <span>🛒</span>
            {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-green-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setPage("dashboard")} className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-green-50 border border-green-200">
                <div className="w-6 h-6 rounded-full bg-green-600 text-white text-xs flex items-center justify-center font-bold uppercase">{user.name?.[0]}</div>
                <span className="text-sm font-bold text-green-700">{user.name?.split(" ")[0]}</span>
              </button>
              <button onClick={() => { setUser(null); setPage("home"); showToast("Logged out!"); }} className="text-xs text-red-500 font-bold hover:underline">Logout</button>
            </div>
          ) : (
            <button onClick={() => setPage("signin")} className="bg-green-600 text-white px-4 py-1.5 rounded-xl text-sm font-bold hover:bg-green-700">Sign In</button>
          )}

          <button onClick={() => setMenuOpen(true)} className="lg:hidden p-2">☰</button>
        </div>
      </div>

      {/* Mobile Menu Drawer (Right Side) */}
      <div className={`lg:hidden fixed inset-y-0 right-0 z-50 w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-black text-green-700 text-lg">Menu</span>
          <button onClick={() => setMenuOpen(false)} className="p-2 text-xl">✕</button>
        </div>
        <div className="flex flex-col p-2">
          {navLinks.map(l => (
            <button 
              key={l.key} 
              onClick={() => { setPage(l.key); setMenuOpen(false); }} 
              className={`text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors ${page === l.key ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} className="lg:hidden fixed inset-0 bg-black bg-opacity-40 z-40" />
      )}
    </nav>
  );
};