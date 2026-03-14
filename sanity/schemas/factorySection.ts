const factorySection = {
    name: 'factorySection',
    title: 'Factory Section',
    type: 'document' as const,
    fields: [
        { name: 'title', title: 'Title', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
        { name: 'order', title: 'Order', type: 'number' },
    ],
}

export default factorySection
