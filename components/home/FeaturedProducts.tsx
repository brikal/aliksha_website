'use client'

import { motion } from 'framer-motion'
import SectionTitle from '@/components/shared/SectionTitle'
import ProductCard from '@/components/products/ProductCard'

// Demo product images mapped to categories
const PRODUCT_IMAGES: Record<string, string> = {
    sarees: '/images/product-saree-1.png',
    dresses: '/images/product-dress-1.png',
    others: '/images/category-others.png',
}

const PRODUCT_IMAGES_ALT: Record<string, string> = {
    sarees: '/images/product-saree-2.png',
    dresses: '/images/product-dress-2.png',
    others: '/images/category-others.png',
}

// Mock featured products (will be replaced by Sanity data)
const MOCK_FEATURED = [
    { _id: '1', name: 'Royal Bandhani Saree', slug: { current: 'royal-bandhani-saree' }, subCategory: 'Bandhani Sarees', images: [{}], category: { slug: { current: 'sarees' } } },
    { _id: '2', name: 'Indigo Batik Dress', slug: { current: 'indigo-batik-dress' }, subCategory: 'Batik Dresses', images: [{}], category: { slug: { current: 'dresses' } } },
    { _id: '3', name: 'Ajrakh Print Kurti', slug: { current: 'ajrakh-print-kurti' }, subCategory: 'Kurtis', images: [{}], category: { slug: { current: 'others' } } },
    { _id: '4', name: 'Cotton Printed Saree', slug: { current: 'cotton-printed-saree' }, subCategory: 'Cotton Printed Sarees', images: [{}], category: { slug: { current: 'sarees' } } },
    { _id: '5', name: 'Work Dress Premium', slug: { current: 'work-dress-premium' }, subCategory: 'Work Dresses', images: [{}], category: { slug: { current: 'dresses' } } },
    { _id: '6', name: 'Bandhani Silk Saree', slug: { current: 'bandhani-silk-saree' }, subCategory: 'Bandhani Sarees', images: [{}], category: { slug: { current: 'sarees' } } },
    { _id: '7', name: 'Premium Bed Sheet Set', slug: { current: 'premium-bed-sheet-set' }, subCategory: 'Bed Sheets', images: [{}], category: { slug: { current: 'others' } } },
    { _id: '8', name: 'Cotton Print Dress', slug: { current: 'cotton-print-dress' }, subCategory: 'Cotton Printed Dresses', images: [{}], category: { slug: { current: 'dresses' } } },
]

export default function FeaturedProducts() {
    return (
        <section className="bg-brand-offwhite py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Featured Products" subtitle="Handpicked from our best collections" />

                {/* Mobile: horizontal scroll, Desktop: 4-col grid */}
                <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
                    {MOCK_FEATURED.map((product, index) => {
                        const catSlug = product.category.slug.current
                        const imageUrl = index % 2 === 0
                            ? PRODUCT_IMAGES[catSlug] || '/images/placeholder-product.jpg'
                            : PRODUCT_IMAGES_ALT[catSlug] || '/images/placeholder-product.jpg'

                        return (
                            <motion.div
                                key={product._id}
                                className="w-64 shrink-0 md:w-auto"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                            >
                                <ProductCard product={product} imageUrl={imageUrl} />
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
