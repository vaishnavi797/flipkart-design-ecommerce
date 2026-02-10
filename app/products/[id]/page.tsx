"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '../../context/Cartcontext';
import { Star, Truck, ShieldCheck, ArrowLeft, Minus, Plus } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<any>(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [id]);

    if (!product) return <div className="pt-40 text-center uppercase tracking-widest">Loading Details...</div>;

    return (
        <main className="pt-40 pb-20 bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10">

                {/* Breadcrumbs */}
                <Link href="/products" className="flex items-center gap-2 text-[10px] tracking-widest uppercase mb-10 text-gray-400 hover:text-black transition-colors">
                    <ArrowLeft size={14} /> Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Product Image */}
                    <div className="bg-[#f9f9f9] aspect-square overflow-hidden flex items-center justify-center">
                        <img src={product.thumbnail} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>

                    {/* Right: Product Info */}
                    <div className="flex flex-col">
                        <p className="text-[11px] font-bold tracking-[0.3em] text-[#00a699] uppercase mb-4">{product.category}</p>
                        <h1 className="font-serif text-[32px] md:text-[42px] tracking-wide text-black mb-4 uppercase">{product.title}</h1>

                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-[24px] font-bold text-black">€ {product.price}.00</span>
                            <span className="text-gray-400 line-through">€ {(product.price * 1.3).toFixed(0)}.00</span>
                            <span className="bg-[#cc0000] text-white text-[10px] px-2 py-1 font-bold uppercase">Save 30%</span>
                        </div>

                        <p className="text-gray-500 text-[15px] leading-relaxed font-light mb-10 border-b border-gray-100 pb-10">
                            {product.description}. This luxury piece from our {product.category} collection is designed to bring sophisticated elegance and unparalleled comfort to your modern home.
                        </p>

                        {/* Quantity & Add to Cart */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <div className="flex items-center border border-gray-200 h-14">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-6 hover:bg-gray-50"><Minus size={16} /></button>
                                <span className="w-12 text-center font-bold">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="px-6 hover:bg-gray-50"><Plus size={16} /></button>
                            </div>
                            <button
                                onClick={() => addToCart({ ...product, quantity })}
                                className="flex-grow bg-[#00a699] text-white font-bold tracking-[0.2em] uppercase text-[12px] h-14 hover:bg-black transition-all duration-500"
                            >
                                Add to Cart
                            </button>
                        </div>

                        {/* Trust Factors */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <Truck size={20} strokeWidth={1.5} className="text-gray-400" />
                                <span className="text-[11px] font-bold tracking-widest uppercase">Free Global Shipping</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <ShieldCheck size={20} strokeWidth={1.5} className="text-gray-400" />
                                <span className="text-[11px] font-bold tracking-widest uppercase">2 Year Warranty</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}