"use client";


import Link from "next/link";
import Image from "next/image";
import { brandConfig } from "@/app/config/brand";

export const Footer = () => {
    return (
        <footer className="py-20 px-6 md:px-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                <div className="space-y-6 max-w-sm">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative h-6 w-6">
                            <Image
                                src={brandConfig.logo}
                                alt={brandConfig.name}
                                width={24}
                                height={24}
                                className="invert"
                            />
                        </div>
                        <span className="text-lg font-bold text-white">{brandConfig.name}</span>
                    </Link>
                    <p className="text-zinc-500 font-medium leading-relaxed">
                        {brandConfig.footer.tagline}
                    </p>
                    <p className="text-zinc-600 text-sm">
                        © {brandConfig.establishmentYear} {brandConfig.footer.companyName}. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-16 md:gap-32">
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-sm uppercase tracking-widest">Legal</h4>
                        <div className="flex flex-col gap-4">
                            {brandConfig.footer.links.map((link) => (
                                <Link key={link.label} href={link.href} className="text-zinc-500 hover:text-white transition-colors font-medium">
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
