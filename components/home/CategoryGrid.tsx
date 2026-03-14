'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import SectionTitle from '@/components/shared/SectionTitle'
import { CATEGORIES } from '@/lib/constants'

export default function CategoryGrid() {
    return (
        <section className="py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Our Collections" subtitle="Explore our handcrafted textile range" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {CATEGORIES.map((category, index) => (
                        <motion.div
                            key={category.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <Link href={`/categories/${category.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-xl">
                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3
                                        className="font-display text-2xl tracking-wider text-white md:text-3xl"
                                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                                    >
                                        {category.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-white/70">{category.subCategories.length} sub-categories</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
