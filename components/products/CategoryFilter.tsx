'use client'

import { useState } from 'react'
import ProductCard from '@/components/products/ProductCard'

interface CategoryProduct {
    _id: string
    name: string
    slug: { current: string }
    subCategory: string
    images: { asset?: { _ref: string } }[]
    category: { slug: { current: string } }
}

interface CategoryFilterProps {
    subCategories: readonly string[]
    products: CategoryProduct[]
}

export default function CategoryFilter({ subCategories, products }: CategoryFilterProps) {
    const [activeFilter, setActiveFilter] = useState('All')

    const filteredProducts = activeFilter === 'All'
        ? products
        : products.filter(p => p.subCategory === activeFilter)

    return (
        <>
            {/* Filter pills */}
            <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
                <button
                    onClick={() => setActiveFilter('All')}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${activeFilter === 'All'
                            ? 'bg-brand-teal text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    All
                </button>
                {subCategories.map((sub) => (
                    <button
                        key={sub}
                        onClick={() => setActiveFilter(sub)}
                        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${activeFilter === sub
                                ? 'bg-brand-teal text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {sub}
                    </button>
                ))}
            </div>

            {/* Product grid */}
            {filteredProducts.length === 0 ? (
                <div className="py-16 text-center">
                    <p className="text-lg text-gray-500">No products found in this filter. Try another.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}
        </>
    )
}
