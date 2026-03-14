import Link from 'next/link'
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { Phone, Mail, MapPin } from 'lucide-react'
import { SITE_NAME, SITE_TAGLINE, FOOTER_QUICK_LINKS, FOOTER_COLLECTION_LINKS, CONTACT_INFO, SOCIAL_LINKS, WHATSAPP_URL } from '@/lib/constants'

export default function Footer() {
    return (
        <footer className="bg-brand-blue text-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {/* Column 1: Brand */}
                    <div className="col-span-2 md:col-span-1">
                        {/* TODO: Logo image */}
                        <span className="font-display text-2xl tracking-[0.2em]">{SITE_NAME}</span>
                        <p className="mt-3 text-sm text-white/70 tracking-[0.06em]">{SITE_TAGLINE}</p>
                        <div className="mt-5 flex gap-4">
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
                                className="text-white/70 transition-colors hover:text-brand-gold" aria-label="Instagram">
                                <FaInstagram className="h-5 w-5" />
                            </a>
                            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"
                                className="text-white/70 transition-colors hover:text-brand-gold" aria-label="Facebook">
                                <FaFacebook className="h-5 w-5" />
                            </a>
                            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer"
                                className="text-white/70 transition-colors hover:text-brand-gold" aria-label="YouTube">
                                <FaYoutube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="font-display mb-4 text-sm uppercase tracking-[0.2em]">Quick Links</h3>
                        <ul className="space-y-2">
                            {FOOTER_QUICK_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-brand-gold tracking-[0.06em]">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Collections */}
                    <div>
                        <h3 className="font-display mb-4 text-sm uppercase tracking-[0.2em]">Collections</h3>
                        <ul className="space-y-2">
                            {FOOTER_COLLECTION_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-brand-gold tracking-[0.06em]">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h3 className="font-display mb-4 text-sm uppercase tracking-[0.2em]">Contact Us</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                    className="flex items-start gap-2 text-sm text-white/70 transition-colors hover:text-brand-gold">
                                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                                    {CONTACT_INFO.phone}
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${CONTACT_INFO.email}`}
                                    className="flex items-start gap-2 text-sm text-white/70 transition-colors hover:text-brand-gold">
                                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                                    {CONTACT_INFO.email}
                                </a>
                            </li>
                            <li>
                                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                    className="flex items-start gap-2 text-sm text-white/70 transition-colors hover:text-brand-gold">
                                    <FaWhatsapp className="mt-0.5 h-4 w-4 shrink-0" />
                                    WhatsApp
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-sm text-white/70">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                {CONTACT_INFO.address}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                    <p className="text-center text-xs text-white/50 tracking-[0.1em]">
                        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved. Registered Trademark ®
                    </p>
                </div>
            </div>
        </footer>
    )
}
