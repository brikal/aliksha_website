// Brand colors
export const BRAND_COLORS = {
    blue: '#1A1A8C',
    teal: '#00A99D',
    gold: '#F5A623',
    offwhite: '#F7F8FF',
    dark: '#222222',
    white: '#FFFFFF',
} as const

// WhatsApp configuration
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '91XXXXXXXXXX'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

// Site configuration
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aliksha.in'
export const SITE_NAME = 'Aliksha Dresses & Kurtis'
export const SITE_TAGLINE = 'Direct from our Gujarat factory to you'

// Navigation links
export const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'About', href: '/about' },
    { label: 'Factory Tour', href: '/factory-tour' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
] as const

// Footer quick links
export const FOOTER_QUICK_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Factory Tour', href: '/factory-tour' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Wholesale', href: '/wholesale' },
] as const

// Footer collection links
export const FOOTER_COLLECTION_LINKS = [
    { label: 'Sarees', href: '/categories/sarees' },
    { label: 'Dresses', href: '/categories/dresses' },
    { label: 'Others', href: '/categories/others' },
    { label: 'All Categories', href: '/categories' },
] as const

// Category data
export const CATEGORIES = [
    {
        name: 'Sarees',
        slug: 'sarees',
        description: 'Exquisite handcrafted sarees featuring Bandhani, Batik, Cotton Printed, and Ajrakh designs.',
        subCategories: ['Bandhani Sarees', 'Batik Sarees', 'Cotton Printed Sarees', 'Ajrakh Printed Sarees'],
        image: '/images/category-sarees.png',
    },
    {
        name: 'Dresses',
        slug: 'dresses',
        description: 'Beautiful dresses in various prints and styles, from traditional to contemporary.',
        subCategories: ['Bandhani Dresses', 'Batik Dresses', 'Cotton Printed Dresses', 'Ajrakh Printed Dresses', 'Work Dresses'],
        image: '/images/category-dresses.png',
    },
    {
        name: 'Others',
        slug: 'others',
        description: 'Kurtis, cut piece fabrics, bed sheets, and more from our Gujarat factory.',
        subCategories: ['Kurtis', 'Cut Piece / Fabric', 'Bed Sheets'],
        image: '/images/category-others.png',
    },
] as const

// Sub-category options (for forms)
export const SUB_CATEGORIES = {
    sarees: ['Bandhani Sarees', 'Batik Sarees', 'Cotton Printed Sarees', 'Ajrakh Printed Sarees'],
    dresses: ['Bandhani Dresses', 'Batik Dresses', 'Cotton Printed Dresses', 'Ajrakh Printed Dresses', 'Work Dresses'],
    others: ['Kurtis', 'Cut Piece / Fabric', 'Bed Sheets'],
} as const

// Contact info (TODO: replace with real values)
export const CONTACT_INFO = {
    phone: '+91 XXXXX XXXXX', // TODO: Real phone number
    email: 'info@aliksha.in', // TODO: Real email
    address: 'Gujarat, India', // TODO: Full address
    businessHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
    googleMapsEmbed: '', // TODO: Google Maps embed URL
} as const

// Social links (TODO: replace with real URLs)
export const SOCIAL_LINKS = {
    instagram: 'https://instagram.com/aliksha', // TODO: Real URL
    facebook: 'https://facebook.com/aliksha', // TODO: Real URL
    youtube: 'https://youtube.com/@aliksha', // TODO: Real URL
} as const

// Factory stats
export const FACTORY_STATS = [
    { number: '15+', label: 'Years in Business' },
    { number: '500+', label: 'Product Varieties' },
    { number: '20+', label: 'States Served' },
    { number: '10,000+', label: 'Happy Clients' },
] as const

// Core values
export const CORE_VALUES = [
    { title: 'Quality', description: 'Premium fabrics and meticulous craftsmanship in every piece.', icon: 'Shield' },
    { title: 'Craftsmanship', description: 'Preserving traditional Indian textile arts since generations.', icon: 'Palette' },
    { title: 'Heritage', description: 'Rooted in Gujarat\'s rich textile heritage and culture.', icon: 'Landmark' },
    { title: 'Reliability', description: 'Trusted by thousands of retailers and customers across India.', icon: 'HandHeart' },
] as const

// USPs
export const USPS = [
    { title: 'Direct from Factory', description: 'No middlemen. Best prices guaranteed on every order.' },
    { title: 'Bulk-Friendly', description: 'Wholesale quantities available for retailers and businesses.' },
    { title: 'Custom Orders', description: 'Custom prints, sizes, and designs available on request.' },
    { title: 'Nationwide Delivery', description: 'We deliver across all states in India with reliable logistics.' },
] as const
