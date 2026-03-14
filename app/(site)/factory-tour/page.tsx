import type { Metadata } from 'next'
import CTABanner from '@/components/shared/CTABanner'
import SectionTitle from '@/components/shared/SectionTitle'

export const metadata: Metadata = {
    title: 'Factory Tour',
    description: 'Take a virtual tour inside the Aliksha factory in Gujarat. See our Bandhani, Batik, and Ajrakh printing process from start to finish.',
}

const PRODUCTION_STEPS = [
    { step: 1, title: 'Fabric Sourcing & Selection', description: 'We carefully select premium cotton, silk, and blended fabrics from trusted suppliers across India, ensuring only the finest raw materials enter our production line.' },
    { step: 2, title: 'Design & Block Making', description: 'Our skilled artisans create intricate designs and carve wooden blocks for traditional printing techniques like Ajrakh and Batik.' },
    { step: 3, title: 'Hand/Machine Printing', description: 'Using traditional Bandhani tie-dye, Batik wax-resist, Ajrakh block printing, and modern cotton printing techniques, each fabric is transformed into a work of art.' },
    { step: 4, title: 'Quality Inspection', description: 'Every piece undergoes rigorous quality checks for color fastness, print alignment, fabric integrity, and overall finish before proceeding to the next stage.' },
    { step: 5, title: 'Finishing & Packaging', description: 'Fabrics are washed, ironed, folded, and carefully packaged with attention to detail, ensuring they reach you in perfect condition.' },
    { step: 6, title: 'Dispatch Across India', description: 'Orders are dispatched through reliable logistics partners, reaching over 20 states across India with tracking and timely delivery.' },
]

export default function FactoryTourPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative flex h-64 items-center justify-center bg-brand-blue md:h-80">
                <div className="absolute inset-0 bg-brand-blue/90" />
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Inside Our Factory
                    </h1>
                    <p className="mt-2 text-white/70">Where tradition meets craftsmanship</p>
                </div>
            </section>

            {/* Intro */}
            <section className="py-12">
                <div className="mx-auto max-w-3xl px-4 text-center">
                    <p className="text-gray-600 leading-relaxed">
                        {/* TODO: Replace with real factory tour copy */}
                        Step inside our Gujarat factory and discover how we transform raw fabrics into stunning
                        textiles. Our production facility combines traditional hand-crafting techniques with
                        modern efficiency to deliver the best quality products at factory-direct prices.
                    </p>
                </div>
            </section>

            {/* Production Process */}
            <section className="bg-brand-offwhite py-16 lg:py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle title="Our Production Process" subtitle="From fabric to finished product" />

                    <div className="space-y-8">
                        {PRODUCTION_STEPS.map((step) => (
                            <div key={step.step} className="flex gap-6 rounded-xl bg-white p-6 shadow-sm">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-teal text-white">
                                    <span
                                        className="font-display text-2xl"
                                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                                    >
                                        {step.step}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-brand-dark">{step.title}</h3>
                                    <p className="mt-1 text-sm text-gray-500 leading-relaxed">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capacity Stats */}
            <section className="bg-brand-blue py-14">
                <div className="mx-auto max-w-4xl px-4">
                    <div className="grid grid-cols-3 gap-8 text-center">
                        {[
                            { number: '1000+', label: 'Units per Day' },
                            { number: '50+', label: 'Machines' },
                            { number: '100+', label: 'Skilled Workers' },
                        ].map((stat, i) => (
                            <div key={i}>
                                <div
                                    className="font-display text-3xl text-white sm:text-4xl"
                                    style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                                >
                                    {stat.number}
                                </div>
                                <p className="mt-1 text-xs text-white/70 sm:text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <CTABanner
                text="Book a Factory Visit"
                buttonText="Contact Us"
                buttonHref="/contact"
                variant="teal"
            />
        </>
    )
}
