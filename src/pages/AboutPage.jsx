import React from 'react';

const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-green-600 font-bold text-sm uppercase tracking-widest">Our Story</span>
        <h1 className="text-4xl font-black text-gray-800 mt-2 mb-4">About FreshMart</h1>
        <p className="text-gray-500 leading-relaxed">
          We are dedicated to bringing fresh, organic produce directly from local farms right to your doorstep. Our mission is to support healthy living and sustainable agriculture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-12 rounded-3xl text-center text-9xl">
          🚜🌾 Fresh
        </div>
        <div>
          <h2 className="text-3xl font-black text-gray-800 mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Every product we offer is hand-picked at peak ripeness and delivered within 24 hours of harvest. We ensure fair pricing for our local farmers and high quality for our customes.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-800">100% Organic Certified</h4>
                <p className="text-sm text-gray-500">All organic items are officially certified.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-800">Support Local Farmers</h4>
                <p className="text-sm text-gray-500">We work directly with community farm networks.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;