'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, MessageCircle } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, WHATSAPP_URL, SITE_NAME } from '@/lib/constants'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-brand-blue/95 backdrop-blur-md shadow-lg'
                : 'bg-brand-blue'
                }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between md:h-[72px]">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        {/* TODO: Replace with actual logo image */}
                        <span className="font-display text-2xl tracking-[0.2em] text-white md:text-3xl">
                            {SITE_NAME}
                        </span>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden items-center gap-1 md:flex">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.href ||
                                (link.href !== '/' && pathname.startsWith(link.href))
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 text-[13px] uppercase tracking-[0.15em] font-medium text-white transition-colors hover:text-brand-gold ${isActive ? 'text-brand-gold' : ''
                                        }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-brand-teal" />
                                    )}
                                </Link>
                            )
                        })}
                    </div>

                    {/* Desktop WhatsApp CTA */}
                    <div className="hidden items-center gap-3 md:flex">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 font-semibold gap-2 rounded-full px-5 tracking-[0.1em] text-[13px] uppercase">
                                <FaWhatsapp className="h-5 w-5" />
                                WhatsApp Us
                            </Button>
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="flex items-center gap-3 md:hidden">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="h-6 w-6 text-brand-gold" />
                        </a>
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger
                                render={
                                    <button id="mobile-menu-trigger" className="text-white focus:outline-none" aria-label="Open menu">
                                        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                                    </button>
                                }
                            />
                            <SheetContent side="left" className="bg-brand-blue border-brand-blue w-72">
                                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                                <div className="flex flex-col gap-2 pt-8">
                                    {/* TODO: Logo here */}
                                    <span className="font-display mb-6 text-2xl tracking-[0.2em] text-white">
                                        {SITE_NAME}
                                    </span>
                                    {NAV_LINKS.map((link) => {
                                        const isActive = pathname === link.href ||
                                            (link.href !== '/' && pathname.startsWith(link.href))
                                        return (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                className={`rounded-lg px-4 py-3 text-sm uppercase tracking-[0.15em] font-medium text-white transition-colors hover:bg-white/10 ${isActive ? 'bg-white/10 text-brand-gold' : ''
                                                    }`}
                                            >
                                                {link.label}
                                            </Link>
                                        )
                                    })}
                                    <div className="mt-4 border-t border-white/20 pt-4">
                                        <Link href="/wholesale" onClick={() => setOpen(false)}
                                            className="block rounded-lg px-4 py-3 text-sm uppercase tracking-[0.15em] font-medium text-white hover:bg-white/10">
                                            Wholesale
                                        </Link>
                                        <Link href="/inquiry" onClick={() => setOpen(false)}
                                            className="block rounded-lg px-4 py-3 text-sm uppercase tracking-[0.15em] font-medium text-white hover:bg-white/10">
                                            Request Quote
                                        </Link>
                                    </div>
                                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-4">
                                        <Button className="w-full bg-brand-gold text-brand-dark hover:bg-brand-gold/90 font-semibold gap-2 tracking-[0.1em] text-sm uppercase">
                                            <FaWhatsapp className="h-5 w-5" />
                                            WhatsApp Us
                                        </Button>
                                    </a>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </nav>
    )
}
