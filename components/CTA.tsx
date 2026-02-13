"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { brandConfig } from "@/app/config/brand";
import { cn } from "@/lib/utils";

export const Statistics = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });


    const fastScroll = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);

    const springScroll = useSpring(fastScroll, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });


    return (
        <section ref={containerRef} className="py-48 px-6 md:px-12 relative">
            <div className="max-w-6xl mx-auto flex flex-col gap-48 relative">

                {/* Continuous Connecting Line Background */}
                <div className="absolute inset-0 pointer-events-none hidden md:block z-0">
                    <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">

                        <motion.path
                            d="M 225 100 C 600 100, 775 250, 775 500 C 775 750, 400 900, 225 900"
                            fill="none"
                            stroke="white"
                            strokeWidth="3"
                            strokeLinecap="round"
                            style={{ pathLength: springScroll }}
                            className="drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]"
                        />


                        <path
                            d="M 225 100 C 600 100, 775 250, 775 500 C 775 750, 400 900, 225 900"
                            fill="none"
                            stroke="white"
                            strokeWidth="1"
                            strokeDasharray="6 6"
                            className="opacity-10"
                        />
                    </svg>
                </div>

                {brandConfig.statistics.map((stat, i) => (
                    <div
                        key={i}
                        className={cn(
                            "relative w-full md:w-[45%] flex",
                            i === 1 ? "md:justify-end md:self-end" : "md:justify-start md:self-start"
                        )}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="w-full bg-[#111] border border-white/10 rounded-3xl p-6 md:p-14 relative z-10"
                        >
                            <h3 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tighter">
                                {stat.value}
                            </h3>
                            <div className="space-y-1">
                                <p className="text-lg md:text-xl font-bold text-white tracking-tight">
                                    {stat.label}
                                </p>
                                <p className="text-zinc-500 text-sm font-medium italic">
                                    {stat.description}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export const WaitlistSection = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setEmail("");
        }
    };

    return (
        <section id="waitlist" className="py-32 px-6 md:px-12">
            <div className="max-w-4xl mx-auto text-center space-y-12">
                <div className="space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold text-white tracking-tight"
                    >
                        {brandConfig.ctaSection.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-zinc-400 font-medium"
                    >
                        {brandConfig.ctaSection.subtitle}
                    </motion.p>
                </div>

                {submitted ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 py-6 px-8 rounded-2xl font-bold text-lg"
                    >
                        {brandConfig.ctaSection.successMessage}
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                            className="flex-1 bg-white h-14 px-6 rounded-xl text-black font-medium focus:ring-2 focus:ring-white outline-none transition-all placeholder:text-zinc-400"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="h-14 px-8 bg-zinc-900 text-white font-bold rounded-xl hover:bg-zinc-800 transition-colors border border-white/10"
                        >
                            {brandConfig.ctaSection.buttonLabel}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
};
