const product = {
    name: 'product',
    title: 'Product',
    type: 'document' as const,
    fields: [
        { name: 'name', title: 'Product Name', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'category', title: 'Category', type: 'reference', to: [{ type: 'category' }], validation: (Rule: { required: () => unknown }) => Rule.required() },
        {
            name: 'subCategory', title: 'Sub-Category', type: 'string',
            options: {
                list: [
                    'Bandhani Sarees', 'Batik Sarees', 'Cotton Printed Sarees', 'Ajrakh Printed Sarees',
                    'Bandhani Dresses', 'Batik Dresses', 'Cotton Printed Dresses', 'Ajrakh Printed Dresses', 'Work Dresses',
                    'Kurtis', 'Cut Piece / Fabric', 'Bed Sheets',
                ],
            },
            validation: (Rule: { required: () => unknown }) => Rule.required(),
        },
        {
            name: 'images', title: 'Images', type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            validation: (Rule: { min: (n: number) => { max: (n: number) => unknown } }) => Rule.min(1).max(8),
        },
        { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
        { name: 'material', title: 'Material', type: 'string' },
        { name: 'availableColors', title: 'Available Colors', type: 'array', of: [{ type: 'string' }] },
        { name: 'availableSizes', title: 'Available Sizes', type: 'array', of: [{ type: 'string' }] },
        { name: 'careInstructions', title: 'Care Instructions', type: 'text' },
        { name: 'isFeatured', title: 'Featured?', type: 'boolean', initialValue: false },
        { name: 'isAvailable', title: 'Available?', type: 'boolean', initialValue: true },
        { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    ],
}

export default product
