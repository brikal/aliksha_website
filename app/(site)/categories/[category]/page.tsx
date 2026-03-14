import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/shared/Breadcrumb'
import CategoryFilter from '@/components/products/CategoryFilter'
import { CATEGORIES } from '@/lib/constants'

// Mock products for each category
function getMockProducts(categorySlug: string) {
    const category = CATEGORIES.find(c => c.slug === categorySlug)
    if (!category) return []

    return category.subCategories.flatMap((sub, idx) =>
        Array.from({ length: 3 }, (_, i) => ({
            _id: `${categorySlug}-${idx}-${i}`,
            name: `${sub} Style ${i + 1}`,
            slug: { current: `${sub.toLowerCase().replace(/[^a-z0-9]/g, '-')}-style-${i + 1}` },
            subCategory: sub,
            images: [{}] as { asset?: { _ref: string } }[],
            category: { slug: { current: categorySlug } },
        }))
    )
}

export function generateStaticParams() {
    return CATEGORIES.map((cat) => ({ category: cat.slug }))
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category: categorySlug } = await params

    const category = CATEGORIES.find(c => c.slug === categorySlug)
    if (!category) notFound()

    const products = getMockProducts(categorySlug)

    return (
        <>
            {/* Hero */}
            <section className="relative flex h-48 items-center justify-center bg-brand-blue md:h-64">
                <div className="relative z-10 text-center">
                    <h1
                        className="font-display text-4xl tracking-wider text-white md:text-6xl"
                        style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                    >
                        {category.name}
                    </h1>
                    <p className="mt-2 text-white/70">{category.description}</p>
                </div>
            </section>

            <section className="py-10 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb items={[
                        { label: 'Home', href: '/' },
                        { label: 'Categories', href: '/categories' },
                        { label: category.name },
                    ]} />

                    <CategoryFilter
                        subCategories={category.subCategories}
                        products={products}
                    />
                </div>
            </section>
        </>
    )
}
