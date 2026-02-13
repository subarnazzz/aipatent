"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FeatureSectionProps {
    badge: string;
    title: string;
    description: string;
    visual: React.ReactNode;
    reverse?: boolean;
}

export const FeatureSection = ({ badge, title, description, visual, reverse }: FeatureSectionProps) => {
    return (
        <section className="py-24 px-6 md:px-12 overflow-hidden">
            <div className={cn(
                "max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16",
                reverse && "md:flex-row-reverse"
            )}>
                {/* Text Content */}
                <div className="flex-1 space-y-6">
                    <motion.span
                        initial={{ opacity: 0, x: reverse ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="px-4 py-1.5 bg-white text-black text-xs font-bold rounded-full uppercase tracking-widest"
                    >
                        {badge}
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white leading-tight"
                    >
                        {title}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-zinc-400 font-medium"
                    >
                        {description}
                    </motion.p>
                </div>

                {/* Visual Element */}
                <div className="flex-1 w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: reverse ? -20 : 20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        {visual}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};



export const InfringementCard = () => (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Infringement Report</span>
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">
            <span>Patent Claim</span>
            <span>Product Match</span>
        </div>

        <div className="space-y-4">
            {[
                { color: "bg-rose-500/80" },
                { color: "bg-emerald-500/80" },
                { color: "bg-emerald-400/80" },
                { color: "bg-amber-500/80" }
            ].map((item, i) => (
                <div key={i} className="flex gap-4">
                    <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[80%] bg-white/10" />
                    </div>
                    <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full w-[60%]", item.color)} />
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs font-bold text-white">85% Risk</span>
                <span className="text-[10px] text-zinc-500 italic">+ 3/3 claims analyzed</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"
                />
            </div>
        </div>
    </div>
);

export const PatentSearchCard = () => (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="mb-6">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Patent Database</span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center justify-between mb-8">
            <span className="text-sm text-zinc-300">AI machine learning</span>
            <div className="h-4 w-4 rounded-full border-2 border-zinc-500" />
        </div>

        <div className="space-y-6">
            <div className="space-y-2">
                <span className="text-xs text-zinc-400 italic">Processing search results...</span>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "65%" }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                        className="h-full bg-white shadow-[0_0_10px_#fff]"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                    <span className="text-xs text-zinc-500">Querying USPTO database...</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                    <span className="text-xs text-zinc-500">Ranking by relevance...</span>
                </div>
            </div>
        </div>
    </div>
);

export const InvalidityCard = () => (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="mb-6">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Prior Art Database</span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center justify-between mb-8">
            <span className="text-sm text-zinc-300">wireless communication protocol comprising of...</span>
            <div className="h-4 w-4 rounded-full border-2 border-zinc-500" />
        </div>

        <div className="space-y-6">
            <div className="space-y-2">
                <span className="text-xs text-zinc-400 italic">Analyzing prior art...</span>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80%" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="h-full bg-white shadow-[0_0_10px_#fff]"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                    <span className="text-xs text-zinc-500">Searching patent databases..</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                    <span className="text-xs text-zinc-500">Ranking by relevance...</span>
                </div>
            </div>
        </div>
    </div>
);
