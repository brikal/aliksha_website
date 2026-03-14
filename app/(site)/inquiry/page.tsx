'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import SectionTitle from '@/components/shared/SectionTitle'
import { WHATSAPP_URL, SUB_CATEGORIES } from '@/lib/constants'

const inquirySchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100),
    phone: z.string().min(10, 'Enter a valid phone number').max(15),
    email: z.string().email('Enter a valid email').optional().or(z.literal('')),
    company: z.string().optional(),
    category: z.union([z.literal('sarees'), z.literal('dresses'), z.literal('others')], { message: 'Select a category' }),
    subCategory: z.string().min(1, 'Select a sub-category'),
    productName: z.string().optional(),
    quantity: z.string().optional(),
    message: z.string().optional(),
})

type InquiryFormData = z.infer<typeof inquirySchema>

export default function InquiryPage() {
    const [submitted, setSubmitted] = useState(false)
    const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<InquiryFormData>({
        resolver: zodResolver(inquirySchema),
        defaultValues: { category: undefined },
    })

    const selectedCategory = watch('category')
    const subCategoryOptions = selectedCategory ? SUB_CATEGORIES[selectedCategory] : []

    const onSubmit = async (data: InquiryFormData) => {
        // TODO: POST to /api/inquiry when in server mode
        console.log('Inquiry form data:', data)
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
                        Request a Quote
                    </h1>
                    <p className="mt-2 text-white/70">Fill in the form below or reach us directly on WhatsApp</p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="mx-auto max-w-2xl px-4">
                    {/* WhatsApp shortcut */}
                    <div className="mb-8 text-center">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 gap-2 rounded-full px-8 py-6 text-lg font-semibold">
                                <FaWhatsapp className="h-5 w-5" />
                                Quick Inquiry via WhatsApp
                            </Button>
                        </a>
                    </div>

                    <div className="text-center text-sm text-gray-400 mb-8">— or fill the form below —</div>

                    {submitted ? (
                        <div className="rounded-xl bg-brand-teal/10 p-8 text-center">
                            <h3 className="text-xl font-semibold text-brand-teal">Inquiry Submitted!</h3>
                            <p className="mt-2 text-gray-600">We&apos;ve received your inquiry. Our team will get back to you within 24 hours.</p>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
                                <Button className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 gap-2">
                                    <FaWhatsapp className="h-4 w-4" />
                                    Follow up on WhatsApp
                                </Button>
                            </a>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="i-name">Full Name *</Label>
                                    <Input id="i-name" placeholder="Your full name" {...register('name')} />
                                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="i-company">Company / Shop Name</Label>
                                    <Input id="i-company" placeholder="Optional" {...register('company')} />
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="i-phone">Phone Number *</Label>
                                    <Input id="i-phone" type="tel" placeholder="Phone number" {...register('phone')} />
                                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="i-email">Email Address</Label>
                                    <Input id="i-email" type="email" placeholder="Optional" {...register('email')} />
                                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="i-category">Product Category *</Label>
                                    <select id="i-category" {...register('category')}
                                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring">
                                        <option value="">Select category</option>
                                        <option value="sarees">Sarees</option>
                                        <option value="dresses">Dresses</option>
                                        <option value="others">Others</option>
                                    </select>
                                    {errors.category && <p className="mt-1 text-sm text-red-500">{errors.category.message}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="i-subCategory">Sub-Category *</Label>
                                    <select id="i-subCategory" {...register('subCategory')}
                                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring">
                                        <option value="">Select sub-category</option>
                                        {subCategoryOptions.map(sub => (
                                            <option key={sub} value={sub}>{sub}</option>
                                        ))}
                                    </select>
                                    {errors.subCategory && <p className="mt-1 text-sm text-red-500">{errors.subCategory.message}</p>}
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="i-product">Product Name or Code</Label>
                                    <Input id="i-product" placeholder="If you know the product" {...register('productName')} />
                                </div>
                                <div>
                                    <Label htmlFor="i-qty">Quantity Required</Label>
                                    <Input id="i-qty" type="number" placeholder="Number of pieces" min={1} {...register('quantity')} />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="i-msg">Message / Special Requirements</Label>
                                <Textarea id="i-msg" placeholder="Any special requirements?" rows={4} {...register('message')} />
                            </div>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-brand-teal text-white hover:bg-brand-teal/90 py-6 text-base"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                            </Button>
                        </form>
                    )}
                </div>
            </section>
        </>
    )
}
