import type { Metadata } from 'next'
import { Shield, Award, FileCheck } from 'lucide-react'
import SectionTitle from '@/components/shared/SectionTitle'
import CTABanner from '@/components/shared/CTABanner'

export const metadata: Metadata = {
    title: 'Quality & Certifications',
    description: 'Aliksha Dresses & Kurtis quality certifications, MSME registration, GST compliance, and registered trademark.',
}

const CERTIFICATIONS = [
    { icon: <Shield className="h-10 w-10" />, name: 'MSME Registered', issuer: 'Ministry of MSME, Govt. of India', description: 'Registered under Micro, Small & Medium Enterprises for recognized business operations.' },
    { icon: <FileCheck className="h-10 w-10" />, name: 'GST Compliant', issuer: 'Government of India', description: 'Fully GST compliant with proper tax registration and invoicing.' },
    { icon: <Award className="h-10 w-10" />, name: 'Registered Trademark ®', issuer: 'IP India', description: 'Aliksha Dresses & Kurtis is a registered trademark, ensuring brand authenticity.' },
]

export default function CertificationsPage() {
    return (
        <>
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Quality & Compliance
                    </h1>
                    <p className="mt-2 text-white/70">Our commitment to standards and authenticity</p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                    <SectionTitle title="Our Certifications" subtitle="Recognized and compliant at every level" />
                    <p className="mx-auto mb-12 max-w-2xl text-gray-600">
                        Aliksha Dresses & Kurtis maintains the highest standards of quality and compliance.
                        All our operations are registered, taxed, and conducted under recognized business certifications.
                    </p>

                    <div className="grid gap-6 sm:grid-cols-3">
                        {CERTIFICATIONS.map((cert, index) => (
                            <div key={index} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">
                                    {cert.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-brand-dark">{cert.name}</h3>
                                <p className="mt-1 text-xs text-brand-teal">{cert.issuer}</p>
                                <p className="mt-2 text-sm text-gray-500">{cert.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Standards */}
            <section className="bg-brand-offwhite py-16">
                <div className="mx-auto max-w-4xl px-4 text-center">
                    <SectionTitle title="Our Quality Standards" />
                    <div className="grid gap-6 sm:grid-cols-2">
                        {[
                            { title: 'Color Fastness', desc: 'All fabrics tested for color fastness to ensure lasting vibrancy.' },
                            { title: 'Fabric Integrity', desc: 'Premium quality fabrics sourced from trusted suppliers.' },
                            { title: 'Print Quality', desc: 'Every print checked for alignment, consistency, and clarity.' },
                            { title: 'Finish & Packaging', desc: 'Professional finishing and careful packaging for every order.' },
                        ].map((item, i) => (
                            <div key={i} className="rounded-xl bg-white p-6 text-left shadow-sm">
                                <h4 className="font-semibold text-brand-dark">{item.title}</h4>
                                <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner
                text="Inquire About Our Standards"
                buttonText="Contact Us"
                buttonHref="/contact"
                variant="blue"
            />
        </>
    )
}
