"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = (e: any) => {
        e.preventDefault();
        if (email === "emilys" && password === "emilyspass") {
            alert("Welcome Emily!");
            router.push('/');
        } else {
            alert("Use 'emilys' and 'emilyspass'");
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center pt-20">
            <h1 className="text-3xl font-serif tracking-widest uppercase mb-10">Login</h1>
            <form onSubmit={handleLogin} className="w-full max-w-[400px] space-y-4">
                <input type="text" placeholder="E-mail" className="w-full border p-4 text-sm" onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" className="w-full border p-4 text-sm" onChange={e => setPassword(e.target.value)} required />
                <button className="w-full bg-[#00a699] text-white py-4 font-bold tracking-widest uppercase">Login</button>
            </form>
        </div>
    );
}