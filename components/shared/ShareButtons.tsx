'use client'

import { FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP_URL } from '@/lib/constants'

export default function ShareButtons({ title }: { title: string }) {
    return (
        <div className="mt-10 flex items-center gap-4 border-t pt-6">
            <span className="text-sm font-medium text-gray-500">Share:</span>
            <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Check out this article: ${title}`)}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1.5 text-sm font-medium text-brand-dark"
            >
                <FaWhatsapp className="h-4 w-4" /> Share on WhatsApp
            </a>
            <button
                onClick={() => {
                    if (typeof navigator !== 'undefined') navigator.clipboard?.writeText(window.location.href)
                }}
                className="rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200"
            >
                Copy Link
            </button>
        </div>
    )
}
