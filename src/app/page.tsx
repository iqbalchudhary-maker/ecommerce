"use client";

import React, { useState } from "react";
import Image from "next/image";

/**
 * app/page.tsx
 * A complete, single-file production-ready E-Commerce Frontend.
 * Built with Next.js App Router, TypeScript, and Tailwind CSS.
 * Using high-quality placeholder images for immediate preview.
 */

export default function EcommercePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Mock data for products using high-quality placeholders
  const products = [
    { id: 1, name: "Premium Wireless Headphones", price: 199, oldPrice: 250, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop", rating: 5 },
    { id: 2, name: "Smart Fitness Watch", price: 129, oldPrice: 180, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop", rating: 4 },
    { id: 3, name: "Leather Travel Bag", price: 89, oldPrice: 120, img: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1000&auto=format&fit=crop", rating: 5 },
    { id: 4, name: "Minimalist Wall Clock", price: 45, oldPrice: 60, img: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=1000&auto=format&fit=crop", rating: 4 },
  ];

  const categories = [
    { id: 1, name: "Tech Gear", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, name: "Lifestyle", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, name: "Accessories", img: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1000&auto=format&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans selection:bg-blue-100">
      
      {/* 1) STICKY NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold bg-blue-600 text-white px-3 py-1 rounded-lg">LUXE</span>
            </div>

            <div className="hidden md:flex flex-1 justify-center px-8">
              <div className="relative w-full max-w-md">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-gray-100 border-none rounded-full py-2 px-5 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                />
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8 text-sm font-medium">
              <a href="#" className="hover:text-blue-600 transition">Home</a>
              <a href="#shop" className="hover:text-blue-600 transition">Shop</a>
              <a href="#categories" className="hover:text-blue-600 transition">Categories</a>
            </div>

            <div className="flex items-center space-x-4 ml-4">
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <span className="text-xl">🛒</span>
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </button>
              <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition">
                Login
              </button>
              <button className="lg:hidden p-2 text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-xl">
            <a href="#" className="block font-medium py-2">Home</a>
            <a href="#shop" className="block font-medium py-2">Shop</a>
            <a href="#categories" className="block font-medium py-2">Categories</a>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold">Login / Account</button>
          </div>
        )}
      </nav>

      <main>
        {/* 2) HERO SECTION */}
        <section className="relative h-[500px] md:h-[650px] w-full bg-gray-900 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Banner"
            fill
            className="object-cover opacity-60"
            priority
            unoptimized
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              NEW SEASON <br /> <span className="text-blue-400">COLLECTION 2026</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8">
              Premium quality accessories designed for the modern professional.
            </p>
            <a href="#shop" className="bg-white text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 shadow-xl">
              Explore Shop
            </a>
          </div>
        </section>

        {/* 3) SHOP BY CATEGORIES */}
        <section id="categories" className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div key={cat.id} className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white text-2xl font-bold">{cat.name}</h3>
                    <p className="text-gray-300 text-sm mt-1">Explore Items →</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4) FEATURED PRODUCTS */}
        <section id="shop" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {products.map((product) => (
                <div key={product.id} className="group">
                  <div className="relative h-96 rounded-3xl overflow-hidden bg-gray-100 mb-5 shadow-sm">
                    <Image
                      src={product.img}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                      unoptimized
                    />
                    <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Sale</div>
                    <div className="absolute inset-x-4 bottom-4 translate-y-16 group-hover:translate-y-0 transition-transform duration-300 bg-white p-2 rounded-2xl shadow-xl flex gap-2">
                      <button onClick={() => setCartCount(c => c + 1)} className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-700">Add to Cart</button>
                      <button className="p-3 bg-gray-100 rounded-xl">👁️</button>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
                  <div className="flex items-center text-amber-400 text-sm mb-3">{"★".repeat(product.rating)}</div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-blue-600">${product.price}</span>
                    <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6) PRODUCT DETAIL DEMO */}
        <section className="bg-slate-50 py-20 border-y">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl">
              <div className="relative h-[500px] rounded-[2rem] overflow-hidden shadow-inner">
                <Image src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop" alt="Product Large" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-blue-600 font-bold text-sm tracking-widest uppercase">Premium Series</span>
                <h1 className="text-4xl md:text-5xl font-black mt-2 text-gray-900">Noise Cancelling Pro</h1>
                <div className="flex items-center gap-4 my-8">
                  <span className="text-4xl font-black text-gray-900">$199.00</span>
                  <span className="bg-green-100 text-green-700 text-xs font-black px-3 py-1 rounded-full">IN STOCK</span>
                </div>
                <p className="text-gray-500 mb-10 text-lg">World-class audio performance meets ultimate comfort. Engineered for music lovers.</p>
                <button onClick={() => setCartCount(c => c + 1)} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-blue-700">Add to Cart</button>
              </div>
            </div>
          </div>
        </section>

        {/* 9) TRUST SECTION */}
        <section className="bg-blue-600 py-16 text-white text-center">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12">
            <div><div className="text-5xl mb-4">🚚</div><h4 className="font-black text-xl">Free Delivery</h4></div>
            <div><div className="text-5xl mb-4">🔄</div><h4 className="font-black text-xl">Easy Returns</h4></div>
            <div><div className="text-5xl mb-4">🛡️</div><h4 className="font-black text-xl">Secure Pay</h4></div>
            <div><div className="text-5xl mb-4">🎧</div><h4 className="font-black text-xl">24/7 Support</h4></div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-950 text-gray-500 py-24 text-center">
        <span className="text-3xl font-black text-white block mb-6">LUXE.</span>
        <p className="text-sm max-w-md mx-auto">© 2026 LUXE E-Commerce. All rights reserved.</p>
      </footer>

      {/* WhatsApp Floating */}
      <a href="#" className="fixed bottom-8 right-8 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50 animate-bounce">💬</a>
    </div>
  );
}