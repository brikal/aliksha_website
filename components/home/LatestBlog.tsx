'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'

// Demo blog images
const BLOG_IMAGES = [
    '/images/blog-bandhani.png',
    '/images/blog-ajrakh.png',
    '/images/factory-interior.png',
]

// Mock blog posts (will be replaced by Sanity data)
const MOCK_POSTS = [
    {
        _id: '1',
        title: 'The Art of Bandhani: Gujarat\'s Tie-Dye Heritage',
        slug: { current: 'art-of-bandhani' },
        publishedAt: '2024-12-15',
        excerpt: 'Discover the centuries-old art of Bandhani tie-dye from Gujarat, and how Aliksha preserves this traditional craft.',
    },
    {
        _id: '2',
        title: '5 Ways to Style an Ajrakh Print Saree',
        slug: { current: '5-ways-style-ajrakh-saree' },
        publishedAt: '2024-12-10',
        excerpt: 'From office to wedding, learn how to style your Ajrakh print saree for every occasion with these expert tips.',
    },
    {
        _id: '3',
        title: 'Why Buy Direct from a Factory Outlet?',
        slug: { current: 'why-buy-factory-outlet' },
        publishedAt: '2024-12-05',
        excerpt: 'Understanding the benefits of purchasing textiles directly from the manufacturer — quality, pricing, and more.',
    },
]

export default function LatestBlog() {
    return (
        <section className="bg-brand-offwhite py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle title="From Our Blog" subtitle="Stories, tips, and textile knowledge" />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {MOCK_POSTS.map((post, index) => (
                        <motion.article
                            key={post._id}
                            className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <Link href={`/blog/${post.slug.current}`}>
                                <div className="relative aspect-video overflow-hidden">
                                    <Image
                                        src={BLOG_IMAGES[index]}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                                <div className="p-5">
                                    <time className="text-xs text-gray-400">
                                        {new Date(post.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </time>
                                    <h3 className="mt-2 text-lg font-semibold text-brand-dark line-clamp-2 group-hover:text-brand-teal transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>
                                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-teal">
                                        Read More <ArrowRight className="h-3.5 w-3.5" />
                                    </span>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-base font-semibold text-brand-blue transition-colors hover:text-brand-teal">
                        View All Posts <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
