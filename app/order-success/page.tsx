"use client";
import React from 'react';
import Link from 'next/link';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
    return (
        <main className="min-h-screen pt-40 pb-20 bg-white flex flex-col items-center justify-center px-6">
            <div className="bg-[#f0f9f8] p-8 rounded-full mb-8">
                <CheckCircle size={60} className="text-[#00a699]" strokeWidth={1.5} />
            </div>

            <h1 className="font-serif text-[32px] md:text-[48px] tracking-widest uppercase text-black mb-4 text-center">
                Thank You For Your Order
            </h1>

            <p className="text-gray-500 tracking-[0.2em] text-[12px] uppercase mb-12 text-center max-w-[500px] leading-loose">
                Your luxury home collection is being prepared. We have sent a confirmation email with your order details.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
                <Link
                    href="/products"
                    className="bg-black text-white px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase flex items-center gap-3 hover:bg-[#00a699] transition-all duration-500"
                >
                    Continue Shopping <ShoppingBag size={16} />
                </Link>

                <Link
                    href="/"
                    className="border border-gray-200 text-black px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase flex items-center gap-3 hover:border-black transition-all"
                >
                    Back to Home <ArrowRight size={16} />
                </Link>
            </div>
        </main>
    );
}