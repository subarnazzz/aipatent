"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { brandConfig } from "@/app/config/brand";

export const Hero = () => {
    return (
        <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 pt-20">
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl sm:text-5xl md:text-8xl font-bold text-white tracking-tight"
                >
                    {brandConfig.hero.title.split(" ").map((word, i) => (
                        <span key={i} className="block md:inline">
                            {word}{" "}
                        </span>
                    ))}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-6 text-lg md:text-xl text-zinc-400 font-medium max-w-2xl"
                >
                    {brandConfig.hero.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-10"
                >
                    <Link
                        href="#waitlist"
                        className="px-8 py-4 bg-white text-black font-bold rounded-xl text-lg hover:bg-zinc-200 transition-colors shadow-2xl shadow-white/10"
                    >
                        {brandConfig.hero.cta}
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};
