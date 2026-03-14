import type { Metadata } from 'next'
import Image from 'next/image'
import { Shield, Palette, Landmark, Heart, Factory, Package, Truck, Users } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'
import CTABanner from '@/components/shared/CTABanner'
import { CORE_VALUES, USPS } from '@/lib/constants'

export const metadata: Metadata = {
    title: 'About Aliksha',
    description: 'Learn about Aliksha Dresses & Kurtis — a Gujarat-based textile factory outlet with over 15 years of crafting authentic Indian textiles.',
}

const iconMap: Record<string, React.ReactNode> = {
    Shield: <Shield className="h-8 w-8" />,
    Palette: <Palette className="h-8 w-8" />,
    Landmark: <Landmark className="h-8 w-8" />,
    HandHeart: <Heart className="h-8 w-8" />,
}

const uspIcons = [
    <Factory key="f" className="h-8 w-8" />,
    <Package key="p" className="h-8 w-8" />,
    <Palette key="pa" className="h-8 w-8" />,
    <Truck key="t" className="h-8 w-8" />,
]

export default function AboutPage() {
    return (
        <>
            {/* Hero Banner */}
            <section className="relative flex h-64 items-center justify-center bg-brand-blue md:h-80">
                <div className="absolute inset-0 bg-brand-blue/90" />
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        About Aliksha
                    </h1>
                    <p className="mt-2 text-white/70">Our story, our craft, our commitment</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                    <SectionTitle title="Our Story" />
                    <div className="space-y-4 text-gray-600 leading-relaxed">
                        {/* TODO: Replace with real founding story */}
                        <p>
                            Founded in Gujarat, the heart of India&apos;s textile industry, Aliksha Dresses & Kurtis
                            has been a trusted name in traditional Indian textiles for over 15 years. What started
                            as a small workshop has grown into a full-scale factory outlet, serving retailers and
                            customers across 20+ states.
                        </p>
                        <p>
                            Our expertise lies in the art of Bandhani (tie-dye), Batik printing, Ajrakh block
                            printing, and cotton printed textiles. Every piece is crafted with attention to detail,
                            preserving centuries-old techniques while embracing modern designs.
                        </p>
                        <p>
                            As a registered factory outlet, we eliminate middlemen to offer the best quality at
                            factory prices — whether you&apos;re buying wholesale or retail.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="bg-brand-offwhite py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="rounded-xl bg-white p-8 shadow-sm">
                            <h3
                                className="font-display text-2xl text-brand-blue"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                Our Mission
                            </h3>
                            <div className="mt-2 h-1 w-10 bg-brand-teal" />
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                To make authentic Gujarat textiles accessible to everyone across India, delivering
                                premium craftsmanship at factory-direct prices while preserving our rich textile heritage.
                            </p>
                        </div>
                        <div className="rounded-xl bg-white p-8 shadow-sm">
                            <h3
                                className="font-display text-2xl text-brand-blue"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                Our Vision
                            </h3>
                            <div className="mt-2 h-1 w-10 bg-brand-teal" />
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                To become India&apos;s most trusted factory outlet for traditional textiles, known for
                                quality, authenticity, and the perfect blend of heritage craftsmanship with contemporary design.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle title="Our Core Values" />
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                        {CORE_VALUES.map((value, index) => (
                            <div key={index} className="rounded-xl bg-brand-offwhite p-6 text-center">
                                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">
                                    {iconMap[value.icon] || <Shield className="h-8 w-8" />}
                                </div>
                                <h4 className="font-semibold text-brand-dark">{value.title}</h4>
                                <p className="mt-1 text-sm text-gray-500">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Aliksha */}
            <section className="bg-brand-offwhite py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle title="Why Choose Aliksha" subtitle="What sets us apart from the rest" />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {USPS.map((usp, index) => (
                            <div key={index} className="rounded-xl bg-white p-6 shadow-sm">
                                <div className="mb-3 text-brand-teal">{uspIcons[index]}</div>
                                <h4 className="font-semibold text-brand-dark">{usp.title}</h4>
                                <p className="mt-1 text-sm text-gray-500">{usp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <CTABanner
                text="Want to know more? Get in touch!"
                buttonText="Contact Us"
                buttonHref="/contact"
                variant="blue"
            />
        </>
    )
}
