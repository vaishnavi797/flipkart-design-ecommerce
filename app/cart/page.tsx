"use client";
import React from 'react';
import { useCart } from '../context/Cartcontext'; // Ensure this path is correct
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    // --- EMPTY CART VIEW ---
    if (!cart || cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center pt-20 px-6">
                <div className="bg-gray-50 p-10 rounded-full mb-8">
                    <ShoppingBag size={48} strokeWidth={1} className="text-gray-300" />
                </div>
                <h1 className="font-serif text-2xl md:text-3xl tracking-[0.2em] mb-6 uppercase text-center">
                    Your cart is empty
                </h1>
                <p className="text-gray-500 text-sm tracking-widest mb-10 text-center uppercase">
                    Looks like you haven't added anything yet.
                </p>
                <Link
                    href="/products"
                    className="bg-black text-white px-10 py-4 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-gray-800 transition-all duration-300"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-40 pb-20">
            {/* Header */}
            <div className="flex flex-col items-center mb-16">
                <h1 className="font-serif text-[32px] tracking-[0.2em] uppercase text-black">Shopping Cart</h1>
                <div className="w-12 h-[1px] bg-black mt-4"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

                {/* --- LEFT: ITEM LIST --- */}
                <div className="lg:col-span-2">
                    {/* Table Header for Desktop */}
                    <div className="hidden md:grid grid-cols-4 border-b border-gray-100 pb-4 text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">
                        <div className="col-span-2">Product</div>
                        <div className="text-center">Quantity</div>
                        <div className="text-right">Total</div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {cart.map((item: any) => (
                            <div key={item.id} className="py-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">

                                {/* Product Image & Info */}
                                <div className="md:col-span-2 flex gap-6 items-center">
                                    <div className="w-24 h-32 bg-[#f9f9f9] overflow-hidden shrink-0">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[13px] font-bold tracking-widest uppercase text-black">
                                            {item.name}
                                        </h3>
                                        <p className="text-[12px] text-gray-400 font-light">
                                            Price: € {item.price.toLocaleString()}.00
                                        </p>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-red-500 mt-4 tracking-widest uppercase transition-colors"
                                        >
                                            <Trash2 size={14} /> Remove
                                        </button>
                                    </div>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex justify-center">
                                    <div className="flex items-center border border-gray-200 h-10">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="px-3 hover:bg-gray-50 transition-colors"
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span className="w-10 text-center text-sm font-medium">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="px-3 hover:bg-gray-50 transition-colors"
                                        >
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                </div>

                                {/* Price Total per Item */}
                                <div className="text-right font-medium text-[15px] hidden md:block">
                                    € {(item.price * item.quantity).toLocaleString()}.00
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- RIGHT: ORDER SUMMARY --- */}
                <div className="relative">
                    <div className="bg-[#fcfcfc] border border-gray-100 p-8 lg:sticky lg:top-32">
                        <h2 className="text-[14px] font-bold tracking-[0.2em] uppercase mb-8 border-b border-gray-200 pb-4">
                            Order Summary
                        </h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-sm tracking-wide">
                                <span className="text-gray-500">Subtotal</span>
                                <span className="font-medium text-black">€ {cartTotal.toLocaleString()}.00</span>
                            </div>
                            <div className="flex justify-between text-sm tracking-wide">
                                <span className="text-gray-500">Shipping</span>
                                <span className="text-[#00a699] font-bold uppercase text-[11px]">Calculated at checkout</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-6 mb-8">
                            <div className="flex justify-between items-baseline">
                                <span className="text-[16px] font-bold tracking-widest uppercase">Total</span>
                                <div className="text-right">
                                    <span className="text-[18px] font-bold text-black">
                                        € {cartTotal.toLocaleString()}.00
                                    </span>
                                    <p className="text-[10px] text-gray-400 mt-1 uppercase">Inclusive of VAT</p>
                                </div>
                            </div>
                        </div>

                        {/* CHECKOUT BUTTON - LINKS TO CHECKOUT PAGE */}
                        <Link
                            href="/checkout"
                            className="w-full bg-[#00a699] text-white py-5 flex items-center justify-center text-[11px] font-bold tracking-[0.3em] uppercase hover:opacity-90 transition-all duration-300"
                        >
                            Proceed to Checkout
                        </Link>

                        <div className="mt-6 flex flex-col items-center gap-4">
                            <p className="text-[9px] text-gray-400 tracking-[0.2em] uppercase">Secure Payments via</p>
                            <div className="flex gap-4 opacity-30 grayscale">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}