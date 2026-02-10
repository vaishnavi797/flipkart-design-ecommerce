"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { User, Search, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../context/Cartcontext';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const { cartCount } = useCart() || { cartCount: 0 };
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // Redirect to products page with a search parameter
            router.push(`/products?q=${searchQuery}`);
            setIsSearchOpen(false);
            setSearchQuery("");
        }
    };

    return (
        <header className="w-full bg-white fixed top-0 left-0 z-[100] border-b border-gray-100">
            {/* Top Black Bar */}
            <div className="w-full bg-black py-2 text-center text-white text-[10px] font-bold tracking-[0.2em] uppercase">
                FREE SHIPPING & FREE RETURNS TO OVER 40 COUNTRIES!
            </div>

            <div className="w-full max-w-[1500px] mx-auto px-10 h-20 flex items-center justify-between relative">

                {/* LOGO */}
                <Link href="/" className="flex items-center shrink-0">
                    <img src="/logo.png" alt="Logo" className="h-10 w-auto object-contain"
                        onError={(e) => e.currentTarget.src = "https://placehold.co/200x80?text=VENETTO+DESIGN"} />
                </Link>

                {/* NAVIGATION */}
                <nav className="flex items-center gap-12">
                    <Link href="/products" className="text-[11px] font-bold tracking-[0.2em] uppercase text-black hover:text-[#00a699]">All Product</Link>
                    {/*<Link href="#" className="text-[11px] font-bold tracking-[0.2em] uppercase text-black hover:text-[#00a699]">Contact</Link>*/}



                    <Link
                        href="/pages/contact-us"
                        className="text-[11px] font-bold tracking-[0.2em] uppercase text-black hover:text-[#00a699]"
                    >
                        Contact
                    </Link>

                </nav>

                {/* ICONS */}
                <div className="flex items-center gap-7 text-black">
                    <Link href="/login"><User size={22} strokeWidth={1.2} /></Link>

                    {/* Search Icon triggers the overlay */}
                    <button onClick={() => setIsSearchOpen(true)}>
                        <Search size={22} strokeWidth={1.2} />
                    </button>

                    <Link href="/cart" className="relative">
                        <ShoppingCart size={22} strokeWidth={1.2} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-[#00a699] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                        )}
                    </Link>
                </div>

                {/* SEARCH OVERLAY - Slides down from the top */}
                {isSearchOpen && (
                    <div className="absolute inset-0 bg-white z-[110] flex items-center px-10 border-b border-gray-200 animate-in slide-in-from-top duration-300">
                        <form onSubmit={handleSearch} className="flex items-center w-full max-w-[800px] mx-auto">
                            <Search size={20} className="text-gray-400 mr-4" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="SEARCH OUR STORE..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full border-none outline-none text-[14px] tracking-widest uppercase placeholder:text-gray-300"
                            />
                            <button type="button" onClick={() => setIsSearchOpen(false)}>
                                <X size={24} strokeWidth={1} className="text-black cursor-pointer ml-4" />
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </header>
    );
}