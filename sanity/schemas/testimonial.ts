const testimonial = {
    name: 'testimonial',
    title: 'Testimonial',
    type: 'document' as const,
    fields: [
        { name: 'customerName', title: 'Customer Name', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'location', title: 'Location', type: 'string' },
        { name: 'rating', title: 'Rating', type: 'number', validation: (Rule: { min: (n: number) => { max: (n: number) => unknown } }) => Rule.min(1).max(5) },
        { name: 'message', title: 'Message', type: 'text', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'productPurchased', title: 'Product Purchased', type: 'string' },
        { name: 'avatar', title: 'Avatar', type: 'image' },
    ],
}

export default testimonial
