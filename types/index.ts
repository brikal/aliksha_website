// Product types
export interface Product {
    _id: string
    name: string
    slug: { current: string }
    category: Category
    subCategory: string
    images: SanityImage[]
    description?: PortableTextBlock[]
    material?: string
    availableColors?: string[]
    availableSizes?: string[]
    careInstructions?: string
    isFeatured: boolean
    isAvailable: boolean
    tags?: string[]
}

export interface Category {
    _id: string
    name: string
    slug: { current: string }
    description?: string
    heroImage?: SanityImage
    displayOrder?: number
}

export interface BlogPost {
    _id: string
    title: string
    slug: { current: string }
    author: string
    publishedAt: string
    mainImage?: SanityImage
    excerpt?: string
    body?: PortableTextBlock[]
    tags?: string[]
}

export interface Testimonial {
    _id: string
    customerName: string
    location: string
    rating: number
    message: string
    productPurchased?: string
    avatar?: SanityImage
}

export interface TeamMember {
    _id: string
    name: string
    role: string
    photo?: SanityImage
    bio?: string
}

export interface FactorySection {
    _id: string
    title: string
    description?: string
    image?: SanityImage
    order: number
}

export interface SiteSettings {
    whatsappNumber?: string
    phone?: string
    email?: string
    address?: string
    googleMapsEmbedUrl?: string
    socialLinks?: {
        instagram?: string
        facebook?: string
        youtube?: string
    }
    metaTitle?: string
    metaDescription?: string
}

// Sanity image type
export interface SanityImage {
    _type: 'image'
    asset: {
        _ref: string
        _type: 'reference'
    }
    hotspot?: {
        x: number
        y: number
        height: number
        width: number
    }
}

// Portable Text block type
export interface PortableTextBlock {
    _type: string
    _key: string
    children?: Array<{
        _type: string
        _key: string
        text: string
        marks?: string[]
    }>
    markDefs?: Array<{
        _type: string
        _key: string
        href?: string
    }>
    style?: string
    listItem?: string
    level?: number
}

// Form types
export interface ContactFormData {
    name: string
    phone: string
    email?: string
    message: string
}

export interface InquiryFormData {
    name: string
    phone: string
    email?: string
    company?: string
    category: 'sarees' | 'dresses' | 'others'
    subCategory: string
    productName?: string
    quantity?: number
    message?: string
}

// Navigation types
export interface NavLink {
    label: string
    href: string
}

export interface BreadcrumbItem {
    label: string
    href?: string
}
