'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import ProductGallery from '@/components/products/ProductGallery'
import { WHATSAPP_URL } from '@/lib/constants'
import { FaWhatsapp } from 'react-icons/fa'
import { Send } from 'lucide-react'

interface ProductDetailClientProps {
    product: {
        name: string
        subCategory: string
        material: string
        availableColors: string[]
        availableSizes: string[]
        description: string
        careInstructions: string
        images: string[]
    }
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
    const [inquiryOpen, setInquiryOpen] = useState(false)

    return (
        <div className="space-y-6">
            <div>
                <Badge className="mb-2 bg-brand-teal text-white hover:bg-brand-teal/90">
                    {product.subCategory}
                </Badge>
                <h1
                    className="font-display text-3xl text-brand-dark tracking-wide"
                    style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                >
                    {product.name}
                </h1>
            </div>

            {product.material && (
                <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase">Material</h3>
                    <p className="mt-1 text-brand-dark">{product.material}</p>
                </div>
            )}

            {product.availableColors.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase">Available Colors</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {product.availableColors.map((color) => (
                            <span key={color} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-brand-dark">
                                {color}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {product.availableSizes.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase">Available Sizes</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {product.availableSizes.map((size) => (
                            <span key={size} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-brand-dark">
                                {size}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase">Description</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {product.careInstructions && (
                <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase">Care Instructions</h3>
                    <p className="mt-1 text-sm text-gray-500">{product.careInstructions}</p>
                </div>
            )}

            {/* CTAs */}
            <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <DialogTrigger
                        render={
                            <Button className="flex-1 bg-brand-teal text-white hover:bg-brand-teal/90 gap-2 text-base py-6">
                                <Send className="h-5 w-5" />
                                Send Inquiry
                            </Button>
                        }
                    />
                    <a
                        href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, I'm interested in "${product.name}". Can you share more details?`)}`}
                        target="_blank" rel="noopener noreferrer" className="flex-1"
                    >
                        <Button className="w-full bg-brand-gold text-brand-dark hover:bg-brand-gold/90 gap-2 text-base py-6">
                            <FaWhatsapp className="h-5 w-5" />
                            WhatsApp Us
                        </Button>
                    </a>
                </div>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Inquire About {product.name}</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4 pt-2" onSubmit={(e) => { e.preventDefault(); setInquiryOpen(false) }}>
                        <div>
                            <Label htmlFor="inq-name">Name *</Label>
                            <Input id="inq-name" placeholder="Your name" required />
                        </div>
                        <div>
                            <Label htmlFor="inq-phone">Phone *</Label>
                            <Input id="inq-phone" placeholder="Phone number" required />
                        </div>
                        <div>
                            <Label htmlFor="inq-email">Email</Label>
                            <Input id="inq-email" type="email" placeholder="Email (optional)" />
                        </div>
                        <div>
                            <Label htmlFor="inq-product">Product</Label>
                            <Input id="inq-product" value={product.name} readOnly className="bg-gray-50" />
                        </div>
                        <div>
                            <Label htmlFor="inq-qty">Quantity</Label>
                            <Input id="inq-qty" type="number" placeholder="Quantity required" min={1} />
                        </div>
                        <div>
                            <Label htmlFor="inq-msg">Message</Label>
                            <Textarea id="inq-msg" placeholder="Any special requirements?" rows={3} />
                        </div>
                        <Button type="submit" className="w-full bg-brand-teal text-white hover:bg-brand-teal/90">
                            Submit Inquiry
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
