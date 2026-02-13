'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const images = [
    {
        src: '/images/sexy-girl-vinous-lingerie-lying-sofa-view-dark-room-427624140.webp',
        alt: 'Sensual Lingerie',
        aspect: 'aspect-w-3 aspect-h-4',
    },
    {
        src: '/images/tb-image_share_1726726176664_jpg.webp',
        alt: 'Elegant Portrait',
        aspect: 'aspect-w-4 aspect-h-3',
    },
    {
        src: '/images/61SW7hushfL._UL500_.jpg',
        alt: 'Detailed Close-up',
        aspect: 'aspect-w-3 aspect-h-4',
    },
    {
        src: '/images/images.jpg',
        alt: 'Refined Style',
        aspect: 'aspect-w-4 aspect-h-3',
    },
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-20 bg-stone-100 dark:bg-stone-900 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-800 dark:text-stone-100 mb-4">
                        The Gallery
                    </h2>
                    <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto italic">
                        "Beauty is in the eye of the beholder, and here, every detail is a masterpiece."
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                            className="relative overflow-hidden group rounded-lg shadow-lg cursor-pointer h-96 w-full"
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
