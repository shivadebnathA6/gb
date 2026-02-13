'use client';

import { motion } from 'framer-motion';
import { Smartphone, Download, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

const features = [
    {
        title: 'Instant Booking',
        description: 'Book your perfect companion in seconds with out seamless interface.',
        icon: Zap,
    },
    {
        title: 'Secure & Private',
        description: 'Your privacy is our priority. End-to-end encryption for all communications.',
        icon: ShieldCheck,
    },
    {
        title: 'Exclusive Access',
        description: 'Get first access to new companions and special VIP offers.',
        icon: Smartphone,
    },
];

export default function DownloadApp() {
    return (
        <section id="download" className="py-24 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden relative">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose-600 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-900 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                            Unlock the Full <span className="text-rose-500">Experience</span>
                        </h2>
                        <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                            Download our exclusive mobile app to browse our full gallery, check real-time availability, and make secure bookings instantly. Experience discreet luxury at your fingertips.
                        </p>

                        <div className="space-y-6 mb-10">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (index * 0.1) }}
                                    className="flex items-start space-x-4"
                                >
                                    <div className="bg-stone-800/50 p-3 rounded-lg border border-stone-700">
                                        <feature.icon className="h-6 w-6 text-rose-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold mb-1">{feature.title}</h3>
                                        <p className="text-stone-400 text-sm">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <a
                                href="/app.apk"
                                download="EleganceApp.apk"
                                className="inline-flex items-center space-x-3 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-rose-600/30 transition-all duration-300"
                            >
                                <Download className="h-6 w-6" />
                                <span className="text-lg">Download Android App</span>
                            </a>
                            <p className="mt-4 text-sm text-stone-500">
                                * Requires Android 8.0 or later for optimal performance.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* App Preview / Phone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotate: 5 }}
                        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex justify-center"
                    >
                        {/* Using a blurred abstract phone-like shape if we don't have a phone frame image, or reuse an image creatively */}
                        <div className="relative w-80 h-[600px] border-8 border-stone-800 rounded-[3rem] bg-stone-900 shadow-2xl overflow-hidden backdrop-blur-sm">
                            {/* Simulated Screen */}
                            <div className="absolute inset-0 bg-stone-800">
                                {/* Reuse one of the gallery images as the app screen background */}
                                <div className="absolute inset-0 opacity-60">
                                    <img
                                        src="/images/sexy-girl-vinous-lingerie-lying-sofa-view-dark-room-427624140.webp"
                                        alt="App Screen"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Overlay UI elements */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-6">
                                    <div className="bg-rose-600/90 backdrop-blur rounded-xl p-4 mb-4 transform translate-y-2">
                                        <h4 className="font-bold text-white text-lg mb-1">Book Tonight?</h4>
                                        <p className="text-xs text-white/90">Browse availability now.</p>
                                    </div>
                                    <div className="w-full h-12 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center">
                                        <span className="text-xs font-medium tracking-widest uppercase">Tap to Enter</span>
                                    </div>
                                </div>

                                {/* Status Bar */}
                                <div className="absolute top-0 w-full h-8 bg-black/20 backdrop-blur-md flex justify-between items-center px-6">
                                    <div className="text-[10px] font-bold">9:41</div>
                                    <div className="flex space-x-1">
                                        <div className="w-3 h-3 bg-white/80 rounded-full"></div>
                                        <div className="w-3 h-3 bg-white/80 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
