import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { WHATSAPP_URL } from '@/lib/constants'

interface CTABannerProps {
    text: string
    buttonText: string
    buttonHref?: string
    variant?: 'gold' | 'teal' | 'blue'
    useWhatsApp?: boolean
}

export default function CTABanner({
    text,
    buttonText,
    buttonHref,
    variant = 'gold',
    useWhatsApp = false,
}: CTABannerProps) {
    const bgClass = {
        gold: 'bg-brand-gold',
        teal: 'bg-brand-teal',
        blue: 'bg-brand-blue',
    }[variant]

    const textClass = variant === 'gold' ? 'text-brand-dark' : 'text-white'
    const buttonBg = variant === 'gold'
        ? 'bg-brand-dark text-white hover:bg-brand-dark/90'
        : 'bg-white text-brand-dark hover:bg-white/90'

    const href = useWhatsApp ? WHATSAPP_URL : buttonHref || '/'

    return (
        <section className={`${bgClass} py-12`}>
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
                <h3 className={`font-display text-2xl tracking-[0.1em] md:text-3xl ${textClass}`}>
                    {text}
                </h3>
                {useWhatsApp ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                        <Button className={`${buttonBg} gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em]`}>
                            <FaWhatsapp className="h-5 w-5" />
                            {buttonText}
                        </Button>
                    </a>
                ) : (
                    <Link href={href}>
                        <Button className={`${buttonBg} rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em]`}>
                            {buttonText}
                        </Button>
                    </Link>
                )}
            </div>
        </section>
    )
}
