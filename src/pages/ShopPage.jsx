import { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS, CATEGORIES } from "../data/mockData";
import { ProductCard, ListProductCard } from "../components/product/ProductCard";

export const ShopPage = () => {
  const { searchQuery } = useApp();
  const [activeCat, setActiveCat] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(15);
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 12;

  let filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === "All" || p.category === activeCat;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPrice = p.price >= minPrice && p.price <= maxPrice;
    return matchCat && matchSearch && matchPrice;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  if (sortBy === "name") filtered = [...filtered].sort((a,b) => a.name.localeCompare(b.name));

  const total = filtered.length;
  const pages = Math.ceil(total / perPage);
  const paged = filtered.slice((currentPage-1)*perPage, currentPage*perPage);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
            <h3 className="font-bold text-gray-800 mb-4">Categories</h3>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => { setActiveCat(c); setCurrentPage(1); }}
                  className={`text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${activeCat===c ? "bg-green-50 text-green-700 font-bold" : "text-gray-600 hover:bg-gray-50"}`}>
                  {c} <span className="text-xs text-gray-400 ml-1">({c==="All" ? PRODUCTS.length : PRODUCTS.filter(p=>p.category===c).length})</span>
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
            <h3 className="font-bold text-gray-800 mb-4">Price Range</h3>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm text-gray-500">${minPrice}</span>
              <span className="text-gray-300 text-sm">–</span>
              <span className="text-sm text-gray-500">${maxPrice}</span>
            </div>
            <input type="range" min="0" max="15" step="0.5" value={maxPrice}
              onChange={e => { setMaxPrice(+e.target.value); setCurrentPage(1); }}
              className="w-full accent-green-600" />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-black text-gray-800">
                {activeCat === "All" ? "All Products" : activeCat}
                {searchQuery && <span className="text-green-600"> · "{searchQuery}"</span>}
              </h1>
              <p className="text-sm text-gray-500 mt-1">{total} products found</p>
            </div>
            <div className="flex items-center gap-3">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none bg-white focus:border-green-500">
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name: A–Z</option>
              </select>
              <div className="flex gap-1">
                <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg ${viewMode==="grid" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600"}`}>⊞</button>
                <button onClick={() => setViewMode("list")} className={`p-2 rounded-lg ${viewMode==="list" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600"}`}>☰</button>
              </div>
            </div>
          </div>

          {paged.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters</p>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" : "flex flex-col gap-4"}>
              {paged.map(p => viewMode === "grid" ? <ProductCard key={p.id} product={p} /> : (
                <ListProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              {[...Array(pages)].map((_,i) => (
                <button key={i} onClick={() => setCurrentPage(i+1)}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${currentPage===i+1 ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-green-50"}`}>
                  {i+1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};