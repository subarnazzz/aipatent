import Link from "next/link";
import { brandConfig } from "@/app/config/brand";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-black text-zinc-400 font-sans py-24 px-6 md:px-12">
            <div className="max-w-3xl mx-auto space-y-12">
                <Link href="/" className="text-white hover:text-zinc-300 transition-colors flex items-center gap-2 font-bold">
                    <span>←</span> Back to Home
                </Link>

                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">Privacy Policy</h1>
                    <p className="text-sm">Last updated: February 2026</p>
                </header>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">1. Information We Collect</h2>
                    <p>
                        At {brandConfig.name}, we collect information to provide better services to our users. This includes:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Contact information (such as email address) when you join our waitlist.</li>
                        <li>Usage data and analytics to improve our AI models and user experience.</li>
                        <li>Information related to your patent searches and analysis (processed securely and confidentially).</li>
                    </ul>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">2. How We Use Information</h2>
                    <p>
                        We use the collected information to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Provide, maintain, and improve our services.</li>
                        <li>Develop new AI features and patent analysis tools.</li>
                        <li>Communicate with you regarding updates and early access.</li>
                        <li>Ensure the security and integrity of our platform.</li>
                    </ul>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">3. Data Security</h2>
                    <p>
                        We implement industry-standard security measures to protect your data. All communication with our servers is encrypted, and we use secure cloud infrastructure for data processing.
                    </p>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">4. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at privacy@{brandConfig.name}.online.
                    </p>
                </section>
            </div>
        </div>
    );
}
