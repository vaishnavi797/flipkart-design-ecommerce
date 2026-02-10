"use client";
import React, { useState } from 'react';
import { useCart } from '../context/Cartcontext';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CheckoutPage() {
    const { cart, cartTotal } = useCart();
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'Luxembourg'
    });

    if (!cart || cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center pt-20">
                <h2 className="font-serif text-2xl tracking-widest mb-6">YOUR CART IS EMPTY</h2>
                <Link href="/products" className="bg-black text-white px-8 py-3 text-[12px] font-bold tracking-[0.2em] uppercase">Return to shop</Link>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Order Placed Successfully! Thank you for shopping with Venetto Design.");
        window.location.href = "/"; // Redirect to home
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2">

                {/* LEFT COLUMN: FORM */}
                <div className="p-8 lg:p-16 border-r border-gray-100 pt-32">
                    <Link href="/">
                        <img src="/logo.png" alt="Logo" className="h-8 mb-10" onError={(e) => e.currentTarget.src = "https://placehold.co/200x80?text=VENETTO"} />
                    </Link>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Contact Info */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-[17px] font-medium">Contact</h2>
                                <Link href="/login" className="text-[12px] text-gray-500 underline">Log in</Link>
                            </div>
                            <input
                                required type="email" placeholder="Email"
                                className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-black outline-none text-sm"
                                value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        {/* Shipping Address */}
                        <div>
                            <h2 className="text-[17px] font-medium mb-4">Shipping address</h2>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <input required type="text" placeholder="First name" className="p-3 border border-gray-300 rounded-md text-sm outline-none" onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                                <input required type="text" placeholder="Last name" className="p-3 border border-gray-300 rounded-md text-sm outline-none" onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                            </div>
                            <input required type="text" placeholder="Address" className="w-full p-3 border border-gray-300 rounded-md text-sm mb-4 outline-none" onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                            <div className="grid grid-cols-2 gap-4">
                                <input required type="text" placeholder="Postal code" className="p-3 border border-gray-300 rounded-md text-sm outline-none" onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })} />
                                <input required type="text" placeholder="City" className="p-3 border border-gray-300 rounded-md text-sm outline-none" onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse md:flex-row justify-between items-center pt-6 gap-4">
                            <Link href="/cart" className="flex items-center text-[#00a699] text-sm">
                                <ChevronLeft size={16} /> Return to cart
                            </Link>
                            <button
                                type="submit"
                                className="w-full md:w-auto bg-[#00a699] text-white px-8 py-5 rounded-md font-bold text-sm hover:opacity-90 transition-opacity"
                            >
                                Complete Order
                            </button>
                        </div>
                    </form>

                    <div className="mt-20 pt-6 border-t border-gray-100 text-[11px] text-gray-400 flex gap-4 uppercase tracking-tighter">
                        <Link href="#">Refund policy</Link>
                        <Link href="#">Shipping policy</Link>
                        <Link href="#">Privacy policy</Link>
                    </div>
                </div>

                {/* RIGHT COLUMN: SUMMARY */}
                <div className="bg-gray-50 p-8 lg:p-16 pt-32 h-full lg:min-h-screen">
                    <div className="max-w-[400px] mx-auto">
                        <div className="space-y-6 mb-10">
                            {cart.map((item: any) => (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="relative w-16 h-16 bg-white border border-gray-200 rounded-lg overflow-hidden shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-[13px] font-medium leading-tight">{item.name}</p>
                                        <p className="text-[11px] text-gray-400 uppercase tracking-widest">{item.category}</p>
                                    </div>
                                    <p className="text-[13px] font-medium">€ {item.price * item.quantity}.00</p>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 py-6 border-t border-b border-gray-200">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">€ {cartTotal}.00</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Shipping</span>
                                <span className="text-[12px] font-bold">FREE</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-6">
                            <span className="text-[18px] font-medium">Total</span>
                            <div className="text-right">
                                <span className="text-[11px] text-gray-400 mr-2 uppercase">EUR</span>
                                <span className="text-[22px] font-bold tracking-tighter">€ {cartTotal}.00</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}