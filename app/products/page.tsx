"use client";
import React, { useEffect, useState, Suspense } from 'react';
import { useCart } from '../context/Cartcontext';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// We separate the list logic to handle the Search Params inside a Suspense boundary
function ProductListContent() {
    const [products, setProducts] = useState<any[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('featured');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const { addToCart } = useCart();
    const searchParams = useSearchParams();
    const query = searchParams.get('q'); // Get search keyword from Navbar

    // 1. Fetch all products from DummyJSON
    useEffect(() => {
        fetch('https://dummyjson.com/products?limit=100')
            .then(res => res.json())
            .then(data => {
                setProducts(data.products);
                setFilteredProducts(data.products);
                setLoading(false);
            });
    }, []);

    // 2. Combined Logic for Search, Filter, and Sort
    useEffect(() => {
        let result = [...products];

        // Search Filter
        if (query) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(query.toLowerCase()) ||
                p.category.toLowerCase().includes(query.toLowerCase())
            );
        }

        // Category Filter
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Sorting
        if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
        if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
        if (sortBy === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title));
        if (sortBy === 'title-desc') result.sort((a, b) => b.title.localeCompare(a.title));

        setFilteredProducts(result);
    }, [sortBy, selectedCategory, products, query]);

    // Unique categories for the dropdown
    const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="tracking-[0.5em] uppercase text-[10px] animate-pulse">Loading Collection...</p>
        </div>
    );

    return (
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">

            {/* Header / Breadcrumbs */}
            <div className="flex flex-col items-center mb-10">
                <nav className="flex gap-2 text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-4 font-bold">
                    {/* FIXED: Added href="/" here */}

                </nav>
                <h1 className="font-serif text-[32px] md:text-[42px] tracking-[0.2em] uppercase text-black">
                    {query ? `Results for: ${query}` : 'New Arrivals'}
                </h1>
            </div>

            {/* FILTER & SORT BAR */}
            <div className="flex flex-col md:flex-row justify-between items-center border-t border-b border-gray-100 py-4 mb-12 gap-6">

                {/* Left: Filter Toggle & Count */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 cursor-pointer group">
                        <SlidersHorizontal size={16} strokeWidth={1.5} />
                        <select
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="text-[11px] font-bold tracking-[0.2em] uppercase bg-transparent outline-none cursor-pointer border-none focus:ring-0"
                        >
                            <option value="all">Filter By Category</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <span className="text-[11px] text-gray-400 tracking-[0.1em] font-light">
                        Showing {filteredProducts.length} products
                    </span>
                </div>

                {/* Right: Sort Dropdown */}
                <div className="flex items-center gap-2 border-b border-transparent hover:border-black transition-all">
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Sort by:</span>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="text-[11px] tracking-[0.1em] bg-transparent outline-none cursor-pointer font-light min-w-[120px] border-none focus:ring-0"
                    >

                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="title-asc">Alphabetically: A-Z</option>
                        <option value="title-desc">Alphabetically: Z-A</option>
                    </select>
                    <ChevronDown size={14} className="text-gray-400" />
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {filteredProducts.map((item) => (
                    <div key={item.id} className="group flex flex-col items-center">

                        {/* Clickable Image Container links to Product Detail */}
                        <div className="relative w-full aspect-[1/1] overflow-hidden bg-[#f3f3f3] mb-6">
                            <Link href={`/products/${item.id}`} className="block w-full h-full">
                                <div className="absolute top-3 left-3 z-10 bg-[#cc0000] text-white text-[9px] font-bold px-2 py-1 uppercase tracking-tighter">
                                    SALE
                                </div>

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                                />
                            </Link>

                            {/* Add to Cart Button stays functional */}
                            <button
                                onClick={() => addToCart(item)}
                                className="absolute bottom-0 left-0 w-full bg-[#00a699] text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-[10px] font-bold tracking-[0.2em] uppercase"
                            >
                                Add to Cart
                            </button>
                        </div>

                        {/* Text Details linked to Product Detail */}
                        <Link href={`/products/${item.id}`} className="text-center px-4 hover:opacity-70 transition-opacity">
                            <h3 className="text-[13px] leading-[1.6] text-[#1a1a1a] font-normal mb-2 min-h-[42px] uppercase tracking-wide">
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
                        </Link>

                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
                <div className="py-40 text-center">
                    <p className="font-serif text-xl tracking-widest text-gray-400 uppercase">
                        No products found for your selection.
                    </p>
                </div>
            )}
        </div>
    );
}

// Main Page Export with Suspense
export default function ProductsPage() {
    return (
        <main className="pt-32 pb-20 bg-white">
            <Suspense fallback={<div className="text-center pt-20">Loading Collection...</div>}>
                <ProductListContent />
            </Suspense>
        </main>
    );
}