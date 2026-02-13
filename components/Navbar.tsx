"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brandConfig } from "@/app/config/brand";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
                <div className="relative h-8 w-8">
                    <Image
                        src={brandConfig.logo}
                        alt={brandConfig.name}
                        width={32}
                        height={32}
                        className="invert"
                    />
                </div>
                <span className="text-xl font-bold text-white">{brandConfig.name}</span>
            </Link>




            <div className="hidden md:block">
                <Link
                    href={brandConfig.navigation.cta.href}
                    className="px-6 py-2.5 bg-white text-black font-semibold rounded-lg text-sm hover:bg-zinc-200 transition-colors"
                >
                    {brandConfig.navigation.cta.label}
                </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-black border-t border-white/10 p-6 flex flex-col gap-6 md:hidden"
                    >

                        <Link
                            href={brandConfig.navigation.cta.href}
                            className="w-full py-3 bg-white text-black text-center font-bold rounded-lg"
                            onClick={() => setIsOpen(false)}
                        >
                            {brandConfig.navigation.cta.label}
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
