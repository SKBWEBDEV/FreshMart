import React, { useState } from 'react';

const FAQS = [
  { q:"How fresh are your products?", a:"All products are sourced daily from local farms and delivered within 24 hours of harvest to ensure maximum freshness." },
  { q:"Do you offer free delivery?", a:"Yes! We offer free delivery on all orders over $50. Orders below $50 have a flat delivery fee of $4.99." },
  { q:"Can I return or exchange items?", a:"If you're not satisfied with any item, contact us within 48 hours of delivery and we'll arrange a replacement or full refund." },
  { q:"Are your products certified organic?", a:"Products labeled 'Organic' carry valid USDA organic certification. You can view certificates on each product's detail page." },
  { q:"How do I track my order?", a:"Once your order is dispatched, you'll receive an email with a tracking link. You can also track from your account dashboard." },
  { q:"What payment methods do you accept?", a:"We accept all major credit/debit cards, PayPal, and digital wallets including Apple Pay and Google Pay." },
];

const FAQsPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-3">Frequently Asked Questions</h1>
        <p className="text-gray-500">Quick answers to help you understand our services, shipping policies, and fresh quality assurance.</p>
      </div>

      <div className="flex flex-col gap-4">
        {FAQS.map((faq, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left px-6 py-4 font-bold text-gray-800 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
            >
              <span>{faq.q}</span>
              <span className="text-green-600 text-xl">{openIndex === i ? "−" : "+"}</span>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-5 pt-1 text-sm text-gray-500 border-t border-gray-50 leading-relaxed bg-gray-50/50">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQsPage;