export const DashboardPage = () => {
  const { user, setUser, setPage, orders, cart, wishlist } = useApp();
  const [activeTab, setActiveTab] = useState("overview");
  if (!user) { setPage("signin"); return null; }

  const tabs = ["overview","orders","settings"];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center mb-4">
            <div className="w-20 h-20 rounded-full bg-green-600 text-white text-3xl font-black flex items-center justify-center mx-auto mb-3">{user.name[0]}</div>
            <h3 className="font-black text-gray-800">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mt-2 inline-block">Premium Member</span>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-3">
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-colors ${activeTab===t ? "bg-green-50 text-green-700 font-bold" : "text-gray-600 hover:bg-gray-50"}`}>
                {t === "overview" ? "📊 Overview" : t === "orders" ? "📦 My Orders" : "⚙️ Settings"}
              </button>
            ))}
            <button onClick={() => { setUser(null); setPage("home"); }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors mt-1">
              🚪 Sign Out
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "overview" && (
            <div>
              <h2 className="text-2xl font-black text-gray-800 mb-6">Welcome back, {user.name.split(" ")[0]}! 👋</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[["Total Orders",ORDERS.length,"📦"],["Cart Items",cart.reduce((s,c)=>s+c.qty,0),"🛒"],["Wishlist",wishlist.length,"❤️"],["Points","340 pts","⭐"]].map(([label,val,icon]) => (
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
                    <span className="text-3xl block mb-2">{icon}</span>
                    <p className="text-2xl font-black text-green-600">{val}</p>
                    <p className="text-xs text-gray-500 mt-1">{label}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-black text-gray-800 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {ORDERS.slice(0,3).map(o => (
                    <div key={o.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{o.id}</p>
                        <p className="text-xs text-gray-400">{o.date} · {o.items} items</p>
                      </div>
                      <div className="text-right">
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">{o.status}</span>
                        <p className="text-sm font-bold text-gray-800 mt-1">${o.total}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              <h2 className="text-2xl font-black text-gray-800 mb-6">My Orders</h2>
              <div className="space-y-4">
                {ORDERS.map(o => (
                  <div key={o.id} className="bg-white rounded-2xl border border-gray-100 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📦</span>
                        <div>
                          <p className="font-black text-gray-800">{o.id}</p>
                          <p className="text-xs text-gray-500">{o.date}</p>
                        </div>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">{o.status}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600 pt-3 border-t border-gray-50">
                      <span>{o.items} items</span>
                      <span className="font-black text-gray-800 text-base">${o.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <h2 className="text-2xl font-black text-gray-800 mb-6">Account Settings</h2>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
                <h3 className="font-bold text-gray-800 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[["Full Name",user.name],["Email",user.email],["Phone",""],["Date of Birth",""]].map(([label, val]) => (
                    <div key={label}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
                      <input defaultValue={val} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 transition-colors" />
                    </div>
                  ))}
                </div>
                <button className="mt-4 bg-green-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">Save Changes</button>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-800 mb-4">Notifications</h3>
                {[["Order Updates","Get notified about your order status"],["Promotions & Deals","Receive exclusive offers and discounts"],["New Products","Be the first to know about new arrivals"]].map(([title, desc]) => (
                  <div key={title} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{title}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer ml-4">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-10 h-6 bg-gray-200 peer-checked:bg-green-600 rounded-full transition-colors peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-5 after:h-5 after:transition-transform" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};