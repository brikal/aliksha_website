import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import SectionTitle from '@/components/shared/SectionTitle'
import { CATEGORIES } from '@/lib/constants'

export const metadata: Metadata = {
    title: 'Our Collections',
    description: 'Browse our complete collection of sarees, dresses, kurtis, and more. Bandhani, Batik, Ajrakh, and Cotton Printed textiles from Gujarat.',
}

export default function CategoriesPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Our Collections
                    </h1>
                    <p className="mt-2 text-white/70">Explore our handcrafted textile range</p>
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
                        From exquisite Bandhani sarees to modern printed dresses, our collections showcase
                        the finest textiles from our Gujarat factory. Browse by category to find
                        exactly what you&apos;re looking for.
                    </p>

                    <div className="space-y-8">
                        {CATEGORIES.map((category) => (
                            <Link
                                key={category.slug}
                                href={`/categories/${category.slug}`}
                                className="group block overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-lg"
                            >
                                <div className="grid md:grid-cols-2">
                                    <div className="relative aspect-video overflow-hidden bg-brand-blue/10 md:aspect-auto md:min-h-[250px]">
                                        <Image
                                            src={category.image}
                                            alt={category.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-center p-8">
                                        <h2
                                            className="font-display text-3xl text-brand-blue transition-colors group-hover:text-brand-teal"
                                            style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                                        >
                                            {category.name}
                                        </h2>
                                        <p className="mt-2 text-gray-600">{category.description}</p>
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {category.subCategories.map((sub) => (
                                                <span key={sub} className="rounded-full bg-brand-offwhite px-3 py-1 text-xs text-gray-600">
                                                    {sub}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
