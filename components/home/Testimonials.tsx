'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'

// Mock testimonials (will be replaced by Sanity data)
const MOCK_TESTIMONIALS = [
    {
        _id: '1',
        customerName: 'Priya Patel',
        location: 'Ahmedabad, Gujarat',
        rating: 5,
        message: 'Amazing quality sarees at factory prices! The Bandhani work is exceptional and the colors are vibrant. Highly recommend for wholesale buyers.',
    },
    {
        _id: '2',
        customerName: 'Rajesh Mehta',
        location: 'Mumbai, Maharashtra',
        rating: 5,
        message: 'We have been sourcing dresses from Aliksha for over 3 years now. Consistent quality, timely delivery, and excellent customer support.',
    },
    {
        _id: '3',
        customerName: 'Sneha Sharma',
        location: 'Jaipur, Rajasthan',
        rating: 4,
        message: 'The Ajrakh prints are authentic and beautiful. My customers love the designs. Great value for money with direct factory pricing.',
    },
]

export default function Testimonials() {
    return (
        <section className="py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle title="What Our Clients Say" subtitle="Trusted by retailers and customers across India" />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {MOCK_TESTIMONIALS.map((testimonial, index) => (
                        <motion.div
                            key={testimonial._id}
                            className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            {/* Stars */}
                            <div className="mb-3 flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < testimonial.rating ? 'fill-brand-gold text-brand-gold' : 'text-gray-200'}`}
                                    />
                                ))}
                            </div>

                            {/* Message */}
                            <blockquote className="mb-4 text-sm leading-relaxed text-gray-600">
                                &ldquo;{testimonial.message}&rdquo;
                            </blockquote>

                            {/* Customer */}
                            <div>
                                <p className="font-semibold text-brand-dark">{testimonial.customerName}</p>
                                <p className="text-xs text-gray-400">{testimonial.location}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
