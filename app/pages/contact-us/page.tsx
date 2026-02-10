"use client";
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ContactUs() {
    const [status, setStatus] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        // Mocking a form submission
        setTimeout(() => {
            setStatus('success');
            alert("Thank you! Your message has been sent to Venetto Design.");
        }, 1500);
    };

    return (
        <main className="pt-40 pb-20 bg-white">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">

                {/* Header Section */}
                <div className="flex flex-col items-center mb-16">
                    <nav className="flex gap-2 text-[10px] tracking-widest uppercase text-gray-400 mb-4">
                        <Link href="/" className="hover:text-black transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-black">Contact Us</span>
                    </nav>
                    <h1 className="font-serif text-[32px] md:text-[42px] tracking-[0.2em] uppercase text-black">Contact Us</h1>
                    <div className="w-12 h-[1px] bg-black mt-6"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* LEFT SIDE: Contact Info */}
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-[14px] font-bold tracking-[0.2em] uppercase mb-6 text-black">Get in Touch</h2>
                            <p className="text-[14px] text-gray-500 leading-relaxed font-light mb-8">
                                Have a question about our collections or need assistance with an order?
                                Our dedicated team is here to help you bring beauty to your home.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-50 p-3 rounded-full">
                                    <Mail size={18} strokeWidth={1.5} className="text-[#00a699]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-black">Email Us</p>
                                    <p className="text-[14px] text-gray-500">support@venettodesign.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-gray-50 p-3 rounded-full">
                                    <Clock size={18} strokeWidth={1.5} className="text-[#00a699]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-black">Business Hours</p>
                                    <p className="text-[14px] text-gray-500">Mon - Fri: 9:00 AM - 6:00 PM (CET)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-gray-50 p-3 rounded-full">
                                    <MapPin size={18} strokeWidth={1.5} className="text-[#00a699]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-black">Location</p>
                                    <p className="text-[14px] text-gray-500">Luxembourg, Europe</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Contact Form */}
                    <div className="bg-[#fcfcfc] border border-gray-100 p-8 md:p-12 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-black outline-none transition-all"
                                        placeholder="Full Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-black outline-none transition-all"
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-black outline-none transition-all"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-black outline-none transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full bg-[#00a699] text-white py-4 text-[12px] font-bold tracking-[0.3em] uppercase hover:opacity-90 transition-opacity disabled:bg-gray-400"
                            >
                                {status === 'sending' ? 'Sending Message...' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </main>
    );
}