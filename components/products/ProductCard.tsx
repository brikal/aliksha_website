'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP_URL } from '@/lib/constants'

interface ProductCardProps {
    product: {
        name: string
        slug: { current: string }
        subCategory: string
        images: { asset?: { _ref: string } }[]
        category?: { slug: { current: string } }
    }
    imageUrl?: string
}

export default function ProductCard({ product, imageUrl }: ProductCardProps) {
    const categorySlug = product.category?.slug?.current || 'others'
    const productUrl = `/categories/${categorySlug}/${product.slug.current}`
    const displayImage = imageUrl || '/images/placeholder-product.jpg'

    return (
        <div className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            {/* Image */}
            <Link href={productUrl} className="relative block aspect-[4/5] overflow-hidden">
                <Image
                    src={displayImage}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <Badge className="absolute left-3 top-3 bg-brand-teal text-white hover:bg-brand-teal/90">
                    {product.subCategory}
                </Badge>
            </Link>

            {/* Info */}
            <div className="p-4">
                <h3 className="mb-3 text-base font-semibold text-brand-dark line-clamp-2">
                    {product.name}
                </h3>
                <div className="flex gap-2">
                    <Link href={productUrl} className="flex-1">
                        <Button variant="outline" className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white text-sm">
                            View Details
                        </Button>
                    </Link>
                    <a href={`${WHATSAPP_URL}?text=Hi, I'm interested in ${encodeURIComponent(product.name)}`}
                        target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button className="w-full bg-brand-teal text-white hover:bg-brand-teal/90 text-sm gap-1">
                            <FaWhatsapp className="h-4 w-4" />
                            Inquire
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    )
}
