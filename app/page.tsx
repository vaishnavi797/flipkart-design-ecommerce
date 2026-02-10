"use client";
import React, { useEffect, useState } from 'react';
import { useCart } from './context/Cartcontext'; // Matches your specific filename
import Link from 'next/link';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // Fetch the first 4 products for the "Featured" section
  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=4')
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data.products);
        setLoading(false);
      });
  }, []);

  return (
    <main className="relative min-h-screen">

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[85vh] flex justify-center items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.jpg"
            alt="Luxury Interior"
            className="w-full h-full object-cover"
            onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600"}
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>


      </section>

      {/* --- FEATURED COLLECTION SECTION (PHASE 3) --- */}
      <section className="max-w-[1500px] mx-auto px-6 md:px-10 py-24 bg-white">

        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <h2 className="font-serif text-[28px] md:text-[36px] tracking-[0.2em] uppercase text-black">
            New Arrivals
          </h2>
          <div className="w-12 h-[1px] bg-black mt-4 mb-6"></div>
          <p className="text-gray-400 text-[11px] tracking-[0.2em] uppercase">
            Handpicked luxury pieces for your home
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-20">
            <p className="tracking-[0.5em] uppercase text-[10px] animate-pulse">Loading Collection...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((item) => (
              <div key={item.id} className="group flex flex-col items-center">

                {/* Image Box */}
                <div className="relative aspect-square w-full bg-[#f9f9f9] overflow-hidden mb-6">
                  {/* Sale Badge */}
                  <div className="absolute top-3 left-3 z-10 bg-[#cc0000] text-white text-[9px] font-bold px-2 py-1 uppercase tracking-tighter">
                    SALE
                  </div>

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Add to Cart Hover Button */}
                  <button
                    onClick={() => addToCart(item)}
                    className="absolute bottom-0 left-0 w-full bg-[#00a699] text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-[10px] font-bold tracking-[0.2em] uppercase"
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Text Details */}
                <div className="text-center px-4">
                  <h3 className="text-[13px] leading-[1.6] text-black font-normal mb-2 min-h-[42px] uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-[#cc0000] text-[15px] font-medium">
                      € {item.price.toLocaleString()}.00
                    </span>
                    <span className="text-[#999] line-through text-[13px] font-light">
                      € {(item.price * 1.3).toFixed(0)}.00
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="flex justify-center mt-20">
          <Link
            href="/products"
            className="bg-black text-white px-12 py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#00a699] transition-colors duration-300"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* --- LUXURY PROMISE SECTION --- */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">Free Shipping</h4>
            <p className="text-[12px] text-gray-500 font-light leading-relaxed">On all orders over €200 to over 40 countries worldwide.</p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">Luxury Quality</h4>
            <p className="text-[12px] text-gray-500 font-light leading-relaxed">Sourced from the finest materials for a premium home experience.</p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">Secure Checkout</h4>
            <p className="text-[12px] text-gray-500 font-light leading-relaxed">Your data is protected with industry-standard encryption.</p>
          </div>
        </div>
      </section>
    </main>
  );
}