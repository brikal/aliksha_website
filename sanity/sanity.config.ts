import product from './schemas/product'
import category from './schemas/category'
import blogPost from './schemas/blogPost'
import testimonial from './schemas/testimonial'
import teamMember from './schemas/teamMember'
import factorySection from './schemas/factorySection'
import siteSettings from './schemas/siteSettings'

export const schemaTypes = [
    product,
    category,
    blogPost,
    testimonial,
    teamMember,
    factorySection,
    siteSettings,
]

export const sanityConfig = {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    schema: { types: schemaTypes },
}
