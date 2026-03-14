'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FACTORY_STATS } from '@/lib/constants'

function AnimatedNumber({ target, suffix = '' }: { target: string; suffix?: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true })

    const numericValue = parseInt(target.replace(/[^0-9]/g, ''))
    const hasPlus = target.includes('+')

    useEffect(() => {
        if (!isInView) return

        let start = 0
        const end = numericValue
        const duration = 2000
        const startTime = performance.now()

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
            start = Math.floor(eased * end)
            setCount(start)
            if (progress < 1) requestAnimationFrame(animate)
        }

        requestAnimationFrame(animate)
    }, [isInView, numericValue])

    return (
        <span ref={ref}>
            {count.toLocaleString()}{hasPlus ? '+' : ''}{suffix}
        </span>
    )
}

export default function FactoryStats() {
    return (
        <section className="bg-brand-blue py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {FACTORY_STATS.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div
                                className="font-display text-4xl text-white sm:text-5xl"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                <AnimatedNumber target={stat.number} />
                            </div>
                            <p className="mt-1 text-sm text-white/70">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
