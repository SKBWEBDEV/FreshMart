import React from 'react';

// You can pass or import your BLOGS array here
const BLOGS = [
  { id:1, title:"10 Benefits of Eating Organic", date:"May 10, 2026", cat:"Health", img:"🌿", excerpt:"Discover why switching to organic produce can transform your health and wellbeing." },
  { id:2, title:"Seasonal Eating Guide – Summer 2026", date:"May 5, 2026", cat:"Nutrition", img:"☀️", excerpt:"Learn which fruits and vegetables are in peak season and how to use them." },
  { id:3, title:"Farm to Table: Our Story", date:"Apr 28, 2026", cat:"About Us", img:"🚜", excerpt:"How we built direct relationships with local farmers to bring you the freshest produce." },
  { id:4, title:"5 Easy Green Smoothie Recipes", date:"Apr 20, 2026", cat:"Recipes", img:"🥤", excerpt:"Quick and delicious smoothie recipes packed with vitamins and minerals." },
];

const BlogPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-3">Our Latest Articles</h1>
        <p className="text-gray-500">Stay informed with healthy tips, delicious recipes, and regular updates from our farm networks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOGS.map(b => (
          <div key={b.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-12 text-center text-6xl group-hover:scale-105 transition-transform">{b.img}</div>
            <div className="p-6">
              <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">{b.cat}</span>
              <h3 className="font-bold text-gray-800 text-lg mt-2 mb-3 line-clamp-2 hover:text-green-600 transition-colors">{b.title}</h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-3">{b.excerpt}</p>
              <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                <span className="text-xs text-gray-400">{b.date}</span>
                <span className="text-xs font-bold text-green-600 group-hover:underline">Read More →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;