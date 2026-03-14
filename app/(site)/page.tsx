import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import FactoryStats from '@/components/home/FactoryStats'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import Testimonials from '@/components/home/Testimonials'
import LatestBlog from '@/components/home/LatestBlog'
import CTABanner from '@/components/shared/CTABanner'
import SectionTitle from '@/components/shared/SectionTitle'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
    return (
        <>
            {/* Section 1 — Hero */}
            <HeroSection />

            {/* Section 2 — Categories Grid */}
            <CategoryGrid />

            {/* Section 3 — Factory Stats Strip */}
            <FactoryStats />

            {/* Section 4 — Featured Products */}
            <FeaturedProducts />

            {/* Section 5 — Brand Story Strip */}
            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-10 md:grid-cols-2">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                            <Image
                                src="/images/factory-interior.png"
                                alt="Aliksha textile factory in Gujarat"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        <div>
                            <h2
                                className="font-display text-3xl tracking-wide text-brand-blue md:text-4xl"
                                style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                            >
                                From Our Factory in Gujarat,
                                <br />
                                To Your Wardrobe
                            </h2>
                            <div className="mt-3 h-1 w-12 bg-brand-teal" />
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                {/* TODO: Replace with real copy about Aliksha heritage */}
                                Aliksha Dresses & Kurtis is a registered textile factory outlet based in Gujarat, India.
                                For over 15 years, we have been crafting exquisite sarees, dresses, and kurtis using
                                traditional techniques like Bandhani, Batik, and Ajrakh printing. Every piece that
                                leaves our factory carries the rich heritage of Gujarat&apos;s textile artistry.
                            </p>
                            <p className="mt-3 text-gray-600 leading-relaxed">
                                By selling directly from our factory, we ensure you get the finest quality at the
                                most competitive prices — no middlemen, no markups.
                            </p>
                            <Link href="/about" className="mt-6 inline-block">
                                <Button className="bg-brand-blue text-white hover:bg-brand-blue/90 gap-2 rounded-full px-6">
                                    Learn Our Story <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 6 — Testimonials */}
            <Testimonials />

            {/* Section 7 — Latest Blog */}
            <LatestBlog />

            {/* Section 8 — WhatsApp CTA Banner */}
            <CTABanner
                text="Ready to order? Let's talk on WhatsApp"
                buttonText="Chat with Us Now"
                useWhatsApp={true}
                variant="gold"
            />

            {/* JSON-LD LocalBusiness Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'LocalBusiness',
                        name: 'Aliksha Dresses & Kurtis',
                        description: 'Textile factory outlet specializing in Bandhani, Batik, Ajrakh sarees, dresses and kurtis.',
                        url: 'https://aliksha.in',
                        telephone: '+91XXXXXXXXXX', // TODO: Real phone
                        address: {
                            '@type': 'PostalAddress',
                            addressRegion: 'Gujarat',
                            addressCountry: 'IN',
                        },
                        priceRange: '₹',
                        image: 'https://aliksha.in/og-image.jpg',
                    }),
                }}
            />
        </>
    )
}
