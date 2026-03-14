'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import SectionTitle from '@/components/shared/SectionTitle'
import { CONTACT_INFO, WHATSAPP_URL } from '@/lib/constants'

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100),
    phone: z.string().min(10, 'Enter a valid phone number').max(15),
    email: z.string().email('Enter a valid email').optional().or(z.literal('')),
    message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false)
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    })

    const onSubmit = async (data: ContactFormData) => {
        // TODO: POST to /api/contact when in server mode
        console.log('Contact form data:', data)
        setSubmitted(true)
    }

    return (
        <>
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        Contact Us
                    </h1>
                    <p className="mt-2 text-white/70">We&apos;d love to hear from you</p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 md:grid-cols-2">
                        {/* Left: Contact Info */}
                        <div className="space-y-6">
                            <SectionTitle title="Get in Touch" align="left" />

                            <div className="space-y-5">
                                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                    className="flex items-start gap-4 rounded-xl bg-brand-offwhite p-4 transition-colors hover:bg-brand-teal/5">
                                    <Phone className="mt-0.5 h-5 w-5 text-brand-teal" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-400">Phone</p>
                                        <p className="font-semibold text-brand-dark">{CONTACT_INFO.phone}</p>
                                    </div>
                                </a>

                                <a href={`mailto:${CONTACT_INFO.email}`}
                                    className="flex items-start gap-4 rounded-xl bg-brand-offwhite p-4 transition-colors hover:bg-brand-teal/5">
                                    <Mail className="mt-0.5 h-5 w-5 text-brand-teal" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-400">Email</p>
                                        <p className="font-semibold text-brand-dark">{CONTACT_INFO.email}</p>
                                    </div>
                                </a>

                                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                    className="flex items-start gap-4 rounded-xl bg-brand-gold/10 p-4 transition-colors hover:bg-brand-gold/20">
                                    <FaWhatsapp className="mt-0.5 h-5 w-5 text-brand-gold" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-400">WhatsApp</p>
                                        <p className="font-semibold text-brand-dark">Chat with us instantly</p>
                                    </div>
                                </a>

                                <div className="flex items-start gap-4 rounded-xl bg-brand-offwhite p-4">
                                    <MapPin className="mt-0.5 h-5 w-5 text-brand-teal" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-400">Factory Address</p>
                                        <p className="font-semibold text-brand-dark">{CONTACT_INFO.address}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-xl bg-brand-offwhite p-4">
                                    <Clock className="mt-0.5 h-5 w-5 text-brand-teal" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-400">Business Hours</p>
                                        <p className="font-semibold text-brand-dark">{CONTACT_INFO.businessHours}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Google Maps iframe */}
                            {CONTACT_INFO.googleMapsEmbed && (
                                <div className="mt-6 aspect-video overflow-hidden rounded-xl">
                                    <iframe
                                        src={CONTACT_INFO.googleMapsEmbed}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Aliksha Factory Location"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Right: Contact Form */}
                        <div>
                            <SectionTitle title="Send a Message" align="left" />

                            {submitted ? (
                                <div className="rounded-xl bg-brand-teal/10 p-8 text-center">
                                    <h3 className="text-xl font-semibold text-brand-teal">Thank you!</h3>
                                    <p className="mt-2 text-gray-600">We&apos;ll contact you within 24 hours.</p>
                                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
                                        <Button className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 gap-2">
                                            <FaWhatsapp className="h-4 w-4" />
                                            Or reach us on WhatsApp
                                        </Button>
                                    </a>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                    <div>
                                        <Label htmlFor="c-name">Name *</Label>
                                        <Input id="c-name" placeholder="Your full name" {...register('name')} />
                                        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                                    </div>

                                    <div>
                                        <Label htmlFor="c-phone">Phone *</Label>
                                        <Input id="c-phone" type="tel" placeholder="Your phone number" {...register('phone')} />
                                        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                                    </div>

                                    <div>
                                        <Label htmlFor="c-email">Email</Label>
                                        <Input id="c-email" type="email" placeholder="Your email (optional)" {...register('email')} />
                                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                                    </div>

                                    <div>
                                        <Label htmlFor="c-message">Message *</Label>
                                        <Textarea id="c-message" placeholder="How can we help you?" rows={5} {...register('message')} />
                                        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-brand-blue text-white hover:bg-brand-blue/90 py-6 text-base"
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
