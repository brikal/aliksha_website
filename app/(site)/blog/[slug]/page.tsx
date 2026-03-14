import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import ShareButtons from '@/components/shared/ShareButtons'

const MOCK_POSTS: Record<string, { title: string; author: string; publishedAt: string; body: string; tags: string[]; image: string }> = {
    'art-of-bandhani': {
        title: "The Art of Bandhani: Gujarat's Tie-Dye Heritage",
        author: 'Aliksha Team',
        publishedAt: '2024-12-15',
        image: '/images/blog-bandhani.png',
        body: `Bandhani, also known as Bandhej, is one of the oldest forms of tie-dye in India. Originating from the state of Gujarat, this art form dates back over 5,000 years.\n\nThe word "Bandhani" comes from the Sanskrit word "bandh" which means to tie. The technique involves plucking the fabric with fingernails into many tiny patterns and tying each point with a thread. When the fabric is dyed, the tied areas resist the dye and create beautiful patterns.\n\nAt Aliksha, we preserve this traditional craft while bringing it to modern customers across India. Our artisans create intricate Bandhani patterns on sarees, dresses, and other textiles.`,
        tags: ['bandhani', 'gujarat', 'heritage'],
    },
    '5-ways-style-ajrakh-saree': {
        title: '5 Ways to Style an Ajrakh Print Saree',
        author: 'Aliksha Team',
        publishedAt: '2024-12-10',
        image: '/images/blog-ajrakh.png',
        body: `Ajrakh prints are known for their distinctive geometric patterns and rich colors. Here are five ways to style your Ajrakh print saree for different occasions.\n\n1. Classic Drape for Weddings: Pair your Ajrakh saree with gold jewelry and a contrast blouse.\n\n2. Office Elegance: Go for a simple drape with minimal accessories.\n\n3. Festival Ready: Add colorful bangles and statement earrings.\n\n4. Casual Chic: Drape it with a crop top for a fusion look.\n\n5. Evening Glam: Add a designer clutch and heels for a sophisticated evening look.`,
        tags: ['ajrakh', 'styling', 'sarees'],
    },
}

export function generateStaticParams() {
    return Object.keys(MOCK_POSTS).map(slug => ({ slug }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = MOCK_POSTS[slug]

    if (!post) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-2xl font-semibold text-brand-dark">Post not found</h1>
                <Link href="/blog" className="mt-4 inline-flex items-center gap-2 text-brand-teal hover:underline">
                    <ArrowLeft className="h-4 w-4" /> Back to Blog
                </Link>
            </div>
        )
    }

    return (
        <article className="py-10 lg:py-16">
            <div className="mx-auto max-w-3xl px-4">
                <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-teal">
                    <ArrowLeft className="h-4 w-4" /> Back to Blog
                </Link>

                {/* Header */}
                <div className="relative mb-8 aspect-video overflow-hidden rounded-xl">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 700px"
                        priority
                    />
                </div>

                <h1
                    className="font-display text-3xl tracking-wide text-brand-dark md:text-4xl"
                    style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}
                >
                    {post.title}
                </h1>
                <div className="mt-3 flex items-center gap-3 text-sm text-gray-400">
                    <span>{post.author}</span>
                    <span>·</span>
                    <time>{new Date(post.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                </div>

                {/* Body */}
                <div className="prose mt-8 max-w-none leading-relaxed text-gray-600" style={{ lineHeight: 1.8, maxWidth: '65ch' }}>
                    {post.body.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>

                {/* Share */}
                <ShareButtons title={post.title} />

                {/* Tags */}
                {post.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="rounded-full bg-brand-offwhite px-3 py-1 text-xs text-gray-500">
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </article>
    )
}
