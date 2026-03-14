import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'

export const metadata: Metadata = {
    title: 'Blog & Updates',
    description: 'Read about textile art, fashion tips, Gujarat heritage, and updates from Aliksha Dresses & Kurtis.',
}

// Demo blog images cycled across posts
const BLOG_IMAGES = [
    '/images/blog-bandhani.png',
    '/images/blog-ajrakh.png',
    '/images/factory-interior.png',
    '/images/category-sarees.png',
    '/images/category-dresses.png',
    '/images/category-others.png',
]

const MOCK_POSTS = [
    { _id: '1', title: "The Art of Bandhani: Gujarat's Tie-Dye Heritage", slug: { current: 'art-of-bandhani' }, author: 'Aliksha Team', publishedAt: '2024-12-15', excerpt: 'Discover the centuries-old art of Bandhani tie-dye from Gujarat.' },
    { _id: '2', title: '5 Ways to Style an Ajrakh Print Saree', slug: { current: '5-ways-style-ajrakh-saree' }, author: 'Aliksha Team', publishedAt: '2024-12-10', excerpt: 'Expert tips on styling your Ajrakh print saree for every occasion.' },
    { _id: '3', title: 'Why Buy Direct from a Factory Outlet?', slug: { current: 'why-buy-factory-outlet' }, author: 'Aliksha Team', publishedAt: '2024-12-05', excerpt: 'Benefits of purchasing textiles directly from the manufacturer.' },
    { _id: '4', title: 'Understanding Batik: The Wax-Resist Printing Technique', slug: { current: 'understanding-batik' }, author: 'Aliksha Team', publishedAt: '2024-11-28', excerpt: 'Learn about the ancient Batik printing technique and its modern applications.' },
    { _id: '5', title: 'Cotton vs Silk: Choosing the Right Fabric', slug: { current: 'cotton-vs-silk' }, author: 'Aliksha Team', publishedAt: '2024-11-20', excerpt: 'A comprehensive guide to choosing between cotton and silk for different occasions.' },
    { _id: '6', title: 'Wholesale Buying Guide for Retailers', slug: { current: 'wholesale-buying-guide' }, author: 'Aliksha Team', publishedAt: '2024-11-15', excerpt: 'Everything you need to know about wholesale textile purchasing.' },
]

export default function BlogPage() {
    return (
        <>
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Blog & Updates
                    </h1>
                    <p className="mt-2 text-white/70">Stories, tips, and textile knowledge</p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {MOCK_POSTS.map((post, index) => (
                            <article key={post._id} className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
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
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <span>{post.author}</span>
                                            <span>·</span>
                                            <time>{new Date(post.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</time>
                                        </div>
                                        <h3 className="mt-2 text-lg font-semibold text-brand-dark line-clamp-2 group-hover:text-brand-teal transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="mt-2 text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>
                                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-teal">
                                            Read More <ArrowRight className="h-3.5 w-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
