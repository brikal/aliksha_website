'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP_URL } from '@/lib/constants'

export default function WhatsAppButton() {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group fixed bottom-6 right-6 z-50"
            aria-label="Chat with us on WhatsApp"
        >
            <motion.div
                className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-brand-gold shadow-lg transition-transform duration-200 hover:scale-110"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <FaWhatsapp className="h-7 w-7 text-white" />
            </motion.div>
            {/* Tooltip */}
            <span className="pointer-events-none absolute -top-10 right-0 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-brand-dark shadow-md opacity-0 transition-opacity group-hover:opacity-100">
                Chat with us
            </span>
        </a>
    )
}
