"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="flex items-center justify-between px-6 py-4 md:px-12 md:py-6 max-w-7xl mx-auto w-full z-50 relative">
            <div className="text-2xl font-bold tracking-tighter text-black hover:text-gray-600 transition-colors cursor-pointer">
                Profire
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-500">
                <Link href="#" className="hover:text-black transition-colors">
                    Home
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                    Profile
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                    About
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                    Help
                </Link>
            </div>

            <div className="hidden md:block">
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 shadow-lg shadow-purple-500/20 transition-all transform hover:scale-105">
                    Sign Up
                </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-black"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg p-6 flex flex-col gap-6 md:hidden border-b border-gray-100 shadow-lg animate-in slide-in-from-top-2 z-50">
                    <Link href="#" className="text-gray-600 hover:text-black font-medium" onClick={() => setIsOpen(false)}>
                        Home
                    </Link>
                    <Link href="#" className="text-gray-600 hover:text-black font-medium" onClick={() => setIsOpen(false)}>
                        Profile
                    </Link>
                    <Link href="#" className="text-gray-600 hover:text-black font-medium" onClick={() => setIsOpen(false)}>
                        About
                    </Link>
                    <Link href="#" className="text-gray-600 hover:text-black font-medium" onClick={() => setIsOpen(false)}>
                        Help
                    </Link>
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full w-full shadow-md">
                        Sign Up
                    </Button>
                </div>
            )}
        </nav>
    );
}
