'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ProductGalleryProps {
    images: string[]
    productName: string
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [zoomed, setZoomed] = useState(false)

    const displayImages = images.length > 0 ? images : ['/images/placeholder-product.jpg']

    return (
        <div className="space-y-4">
            {/* Main image */}
            <div
                className="relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-xl bg-gray-100"
                onClick={() => setZoomed(!zoomed)}
            >
                <Image
                    src={displayImages[selectedIndex]}
                    alt={`${productName} - Image ${selectedIndex + 1}`}
                    fill
                    className={`object-cover transition-transform duration-500 ${zoomed ? 'scale-150' : 'scale-100'}`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                />
            </div>

            {/* Thumbnails */}
            {displayImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {displayImages.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => { setSelectedIndex(idx); setZoomed(false) }}
                            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${idx === selectedIndex ? 'border-brand-teal' : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                        >
                            <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" sizes="80px" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
