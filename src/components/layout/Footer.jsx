import { useApp } from "../../context/AppContext";

export const Footer = () => {
  const { setPage } = useApp();
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌿</span>
              <span className="font-black text-2xl text-white">FreshMart</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">Your trusted source for fresh, organic groceries delivered straight from local farms to your door.</p>
            <div className="flex gap-3 mt-5">
              {["📘","🐦","📸","▶️"].map((ic,i) => <button key={i} className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors">{ic}</button>)}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[["home","Home"],["shop","Shop"],["about","About Us"],["blog","Blog"],["contact","Contact"],["faqs","FAQs"]].map(([k,l]) => (
                <button key={k} onClick={() => setPage(k)} className="text-left text-sm text-gray-400 hover:text-green-400 transition-colors">{l}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Categories</h4>
            <div className="flex flex-col gap-2">
              {["Vegetables","Fruits","Dairy","Bakery","Pantry"].map(c => (
                <span key={c} className="text-sm text-gray-400 hover:text-green-400 cursor-pointer transition-colors">{c}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact Info</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <p>📍 123 Farm Lane, Green Valley, CA 90210</p>
              <p>📞 +1 (800) 555-FRESH</p>
              <p>✉️ hello@freshmart.com</p>
              <p>🕐 Mon–Sat: 8am – 8pm</p>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold text-white mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input placeholder="Your email" className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500" />
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors">→</button>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 FreshMart. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Cookie Policy</span>
          </div>
          <div className="flex gap-2">
            {["💳","🏦","📱","💰"].map((p,i) => <span key={i} className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-xs">{p}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
};