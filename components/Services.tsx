'use client';

import { motion } from 'framer-motion';
import { Utensils, Moon, Plane, PartyPopper } from 'lucide-react';

const services = [
    {
        title: 'Dinner Date',
        description: 'Enjoy a romantic evening with fine dining and stimulating conversation.',
        icon: Utensils,
    },
    {
        title: 'Overnight Stay',
        description: 'Experience the comfort of a dedicated companion throughout the night.',
        icon: Moon,
    },
    {
        title: 'Travel Companion',
        description: 'Explore the world with someone who appreciates the journey.',
        icon: Plane,
    },
    {
        title: 'Private Events',
        description: 'Make your events memorable with a sophisticated presence.',
        icon: PartyPopper,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-white dark:bg-stone-800 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">
                        Our Services
                    </h2>
                    <p className="text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
                        Tailored experiences designed to exceed your expectations.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                            className="bg-stone-50 dark:bg-stone-700 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-stone-100 dark:border-stone-600"
                        >
                            <div className="flex justify-center mb-6">
                                <div className="bg-rose-100 dark:bg-rose-900 p-4 rounded-full">
                                    <service.icon className="h-8 w-8 text-rose-500 dark:text-rose-300" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 mb-2 text-center font-serif">
                                {service.title}
                            </h3>
                            <p className="text-stone-600 dark:text-stone-300 text-center text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
