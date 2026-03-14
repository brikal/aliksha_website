import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/shared/Breadcrumb'
import ProductGallery from '@/components/products/ProductGallery'
import ProductDetailClient from '@/components/products/ProductDetailClient'
import ProductCard from '@/components/products/ProductCard'
import { CATEGORIES } from '@/lib/constants'

// Generate static paths for all products
export function generateStaticParams() {
    const params: { category: string; slug: string }[] = []
    CATEGORIES.forEach(cat => {
        cat.subCategories.forEach((sub, idx) => {
            for (let i = 0; i < 3; i++) {
                params.push({
                    category: cat.slug,
                    slug: `${sub.toLowerCase().replace(/[^a-z0-9]/g, '-')}-style-${i + 1}`,
                })
            }
        })
    })
    return params
}

// Mock product data generator
function getMockProduct(categorySlug: string, slug: string) {
    const category = CATEGORIES.find(c => c.slug === categorySlug)
    if (!category) return null

    return {
        name: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        slug: { current: slug },
        subCategory: category.subCategories[0],
        category: { name: category.name, slug: { current: categorySlug } },
        material: 'Pure Cotton',
        availableColors: ['Red', 'Blue', 'Green', 'Yellow', 'Maroon'],
        availableSizes: ['Free Size', 'S', 'M', 'L', 'XL'],
        description: 'A beautifully crafted textile piece featuring traditional Gujarat printing techniques. Made with premium quality fabric for comfort and durability.',
        careInstructions: 'Hand wash in cold water. Do not bleach. Dry in shade. Iron on low heat.',
        images: [] as string[],
    }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
    const { category: categorySlug, slug } = await params

    const product = getMockProduct(categorySlug, slug)
    if (!product) notFound()

    const category = CATEGORIES.find(c => c.slug === categorySlug)

    // Related products mock
    const relatedProducts = category?.subCategories.slice(0, 4).map((sub, idx) => ({
        _id: `related-${idx}`,
        name: `${sub} Style ${idx + 1}`,
        slug: { current: `${sub.toLowerCase().replace(/[^a-z0-9]/g, '-')}-style-${idx + 1}` },
        subCategory: sub,
        images: [{}] as { asset?: { _ref: string } }[],
        category: { slug: { current: categorySlug } },
    })) || []

    return (
        <section className="py-10 lg:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Breadcrumb items={[
                    { label: 'Home', href: '/' },
                    { label: 'Categories', href: '/categories' },
                    { label: category?.name || '', href: `/categories/${categorySlug}` },
                    { label: product.name },
                ]} />

                <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
                    {/* Left: Gallery */}
                    <ProductGallery images={product.images} productName={product.name} />

                    {/* Right: Product Info */}
                    <ProductDetailClient product={product} />
                </div>

                {/* JSON-LD Product Schema */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'Product',
                            name: product.name,
                            description: product.description,
                            brand: { '@type': 'Brand', name: 'Aliksha' },
                            material: product.material,
                        }),
                    }}
                />

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16">
                        <h2
                            className="font-display mb-6 text-2xl text-brand-blue"
                            style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                        >
                            Related Products
                        </h2>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p._id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
