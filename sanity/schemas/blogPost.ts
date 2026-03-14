const blogPost = {
    name: 'blogPost',
    title: 'Blog Post',
    type: 'document' as const,
    fields: [
        { name: 'title', title: 'Title', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'author', title: 'Author', type: 'string' },
        { name: 'publishedAt', title: 'Published At', type: 'datetime' },
        { name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } },
        { name: 'excerpt', title: 'Excerpt', type: 'text', validation: (Rule: { max: (n: number) => unknown }) => Rule.max(160) },
        { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] },
        { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    ],
}

export default blogPost
