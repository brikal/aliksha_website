const category = {
    name: 'category',
    title: 'Category',
    type: 'document' as const,
    fields: [
        { name: 'name', title: 'Name', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } },
        { name: 'displayOrder', title: 'Display Order', type: 'number' },
    ],
}

export default category
