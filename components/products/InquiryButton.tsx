'use client'

import { FaWhatsapp } from 'react-icons/fa'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WHATSAPP_URL } from '@/lib/constants'

interface InquiryButtonProps {
    productName: string
    onOpenInquiry?: () => void
}

export default function InquiryButton({ productName, onOpenInquiry }: InquiryButtonProps) {
    const whatsappMessage = encodeURIComponent(
        `Hi, I'm interested in "${productName}". Can you share more details?`
    )

    return (
        <div className="flex flex-col gap-3 sm:flex-row">
            <Button
                onClick={onOpenInquiry}
                className="flex-1 bg-brand-teal text-white hover:bg-brand-teal/90 gap-2 text-base py-6"
            >
                <Send className="h-5 w-5" />
                Send Inquiry
            </Button>
            <a
                href={`${WHATSAPP_URL}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
            >
                <Button className="w-full bg-brand-gold text-brand-dark hover:bg-brand-gold/90 gap-2 text-base py-6">
                    <FaWhatsapp className="h-5 w-5" />
                    WhatsApp Us
                </Button>
            </a>
        </div>
    )
}
