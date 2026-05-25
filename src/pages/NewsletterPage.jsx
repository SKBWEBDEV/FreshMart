import { useState } from "react"; // এটি অবশ্যই লাগবে

export const NewsletterPage = () => {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <span className="text-7xl block mb-6">{subscribed ? "🎉" : "📧"}</span>
      <h1 className="text-4xl font-black text-gray-800 mb-3">{subscribed ? "You're In!" : "Stay Fresh & Updated"}</h1>
      {subscribed ? (
        <p className="text-gray-500 text-lg">Welcome to the FreshMart community! Expect weekly deals and recipes in your inbox.</p>
      ) : (
        <>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Join 10,000+ subscribers getting weekly deals, seasonal recipes, and health tips.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input placeholder="Your email address" className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500" />
            <button onClick={() => setSubscribed(true)} className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">Subscribe</button>
          </div>
          <p className="text-xs text-gray-400 mt-4">No spam, unsubscribe anytime.</p>
        </>
      )}
    </div>
  );
};