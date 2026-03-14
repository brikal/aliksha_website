import ProductCard from './ProductCard'

interface ProductGridProps {
    products: Array<{
        _id: string
        name: string
        slug: { current: string }
        subCategory: string
        images: { asset?: { _ref: string } }[]
        category?: { slug: { current: string } }
    }>
}

export default function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="py-16 text-center">
                <p className="text-lg text-gray-500">No products found in this filter. Try another.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
    )
}
