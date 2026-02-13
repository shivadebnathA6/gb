'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/pexels-adarsh-mp-29065363.jpg"
                    alt="Elegant Background"
                    fill
                    className="object-cover opacity-80 dark:opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-stone-900/30 backdrop-hue-rotate-180" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold tracking-tight mb-6 drop-shadow-lg"
                >
                    Discover True <span className="text-rose-400">Intimacy</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    className="text-lg md:text-xl text-stone-200 mb-8 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md"
                >
                    Experience a world of sophisticated companionship, where every moment is crafted for your pleasure and comfort.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <a
                        href="#download"
                        className="inline-block bg-rose-600 hover:bg-rose-700 text-white font-medium py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-xl uppercase tracking-widest text-sm"
                    >
                        Download App
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white z-10"
            >
                <ArrowDown className="w-8 h-8 opacity-80" />
            </motion.div>
        </section>
    );
}
