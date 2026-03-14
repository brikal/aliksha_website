'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP_URL } from '@/lib/constants'

export default function HeroSection() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
            {/* Background with overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url('/images/hero-bg.png')`,
                    backgroundColor: '#1A1A8C',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
                <motion.h1
                    className="font-display text-5xl leading-tight tracking-wider text-white sm:text-6xl md:text-7xl lg:text-8xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                >
                    Crafted in Gujarat.
                    <br />
                    Worn Across India.
                </motion.h1>

                <motion.p
                    className="mx-auto mt-6 max-w-2xl text-lg text-white/80 sm:text-xl tracking-[0.08em]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                >
                    Direct factory pricing on sarees, dresses & kurtis
                </motion.p>

                <motion.div
                    className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                >
                    <Link href="/categories">
                        <Button size="lg" className="bg-brand-teal text-white hover:bg-brand-teal/90 rounded-full px-8 py-6 text-sm font-semibold uppercase tracking-[0.15em]">
                            Explore Collections
                        </Button>
                    </Link>
                    <a href={`${WHATSAPP_URL}?text=Hi, I'd like to know more about your products.`}
                        target="_blank" rel="noopener noreferrer">
                        <Button size="lg" className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 rounded-full px-8 py-6 text-sm font-semibold gap-2 uppercase tracking-[0.15em]">
                            <FaWhatsapp className="h-5 w-5" />
                            WhatsApp for Inquiry
                        </Button>
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="h-10 w-6 rounded-full border-2 border-white/40">
                    <div className="mx-auto mt-2 h-2 w-1 rounded-full bg-white/60" />
                </div>
            </motion.div>
        </section>
    )
}
