interface SectionTitleProps {
    title: string
    subtitle?: string
    align?: 'left' | 'center'
}

export default function SectionTitle({ title, subtitle, align = 'center' }: SectionTitleProps) {
    return (
        <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>
            <h2 className="font-display text-3xl tracking-[0.12em] text-brand-blue md:text-4xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-2 text-base text-gray-500">{subtitle}</p>
            )}
            <div
                className={`mt-3 h-1 w-12 bg-brand-teal ${align === 'center' ? 'mx-auto' : ''
                    }`}
            />
        </div>
    )
}
