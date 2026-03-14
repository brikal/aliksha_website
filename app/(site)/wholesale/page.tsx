import type { Metadata } from 'next'
import { Package, Truck, Palette, DollarSign } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'
import CTABanner from '@/components/shared/CTABanner'

export const metadata: Metadata = {
    title: 'Wholesale & Bulk Orders',
    description: 'Buy wholesale textiles direct from Aliksha factory. Bulk pricing on sarees, dresses, kurtis. Custom prints and sizes available.',
}

const BENEFITS = [
    { icon: <DollarSign className="h-8 w-8" />, title: 'Factory Direct Pricing', description: 'No middlemen — get the best wholesale rates directly from our Gujarat factory.' },
    { icon: <Package className="h-8 w-8" />, title: 'Bulk Quantities', description: 'Order in bulk with flexible MOQs suited for retailers and distributors.' },
    { icon: <Palette className="h-8 w-8" />, title: 'Custom Orders', description: 'Custom prints, colors, and sizes available on request for bulk buyers.' },
    { icon: <Truck className="h-8 w-8" />, title: 'Pan-India Delivery', description: 'Reliable logistics across all states with order tracking and timely delivery.' },
]

export default function WholesalePage() {
    return (
        <>
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Wholesale & Bulk Orders
                    </h1>
                    <p className="mt-2 text-white/70">Partner with us for competitive wholesale pricing</p>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle title="Why Buy Wholesale from Aliksha?" subtitle="Benefits for retailers and distributors" />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {BENEFITS.map((benefit, index) => (
                            <div key={index} className="rounded-xl bg-brand-offwhite p-6 text-center">
                                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">
                                    {benefit.icon}
                                </div>
                                <h3 className="font-semibold text-brand-dark">{benefit.title}</h3>
                                <p className="mt-1 text-sm text-gray-500">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MOQ & Pricing */}
            <section className="bg-brand-offwhite py-16">
                <div className="mx-auto max-w-4xl px-4 sm:px-6">
                    <SectionTitle title="Minimum Order & Pricing" />
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3
                                className="font-display text-xl text-brand-blue"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                Minimum Order Quantity
                            </h3>
                            <div className="mt-2 h-1 w-10 bg-brand-teal" />
                            <ul className="mt-4 space-y-2 text-sm text-gray-600">
                                {/* TODO: Replace with real MOQ values */}
                                <li>• Sarees: 50 pieces minimum</li>
                                <li>• Dresses: 50 pieces minimum</li>
                                <li>• Kurtis: 100 pieces minimum</li>
                                <li>• Cut Piece / Fabric: 100 meters minimum</li>
                                <li>• Bed Sheets: 50 sets minimum</li>
                            </ul>
                        </div>
                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3
                                className="font-display text-xl text-brand-blue"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                Pricing Tiers
                            </h3>
                            <div className="mt-2 h-1 w-10 bg-brand-teal" />
                            <ul className="mt-4 space-y-2 text-sm text-gray-600">
                                <li>• Bulk pricing available on request</li>
                                <li>• Tiered discounts for larger orders</li>
                                <li>• Special rates for repeat customers</li>
                                <li>• Custom pricing for exclusive designs</li>
                                <li>• Contact us for a detailed price list</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Custom Orders */}
            <section className="py-16">
                <div className="mx-auto max-w-4xl px-4 text-center">
                    <SectionTitle title="Custom Order Options" subtitle="Get exactly what you need" />
                    <div className="grid gap-6 sm:grid-cols-3">
                        {['Custom Prints', 'Custom Sizes', 'Custom Colors'].map((item) => (
                            <div key={item} className="rounded-xl border border-brand-teal/20 p-6">
                                <h4 className="text-lg font-semibold text-brand-dark">{item}</h4>
                                <p className="mt-2 text-sm text-gray-500">Available on bulk orders. Contact us for details and sampling.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTABanner
                text="Ready to place a wholesale order?"
                buttonText="Chat with Us on WhatsApp"
                useWhatsApp={true}
                variant="gold"
            />
        </>
    )
}
