const siteSettings = {
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document' as const,
    // Singleton — only one document of this type should exist
    fields: [
        { name: 'whatsappNumber', title: 'WhatsApp Number', type: 'string' },
        { name: 'phone', title: 'Phone Number', type: 'string' },
        { name: 'email', title: 'Email Address', type: 'string' },
        { name: 'address', title: 'Address', type: 'text' },
        { name: 'googleMapsEmbedUrl', title: 'Google Maps Embed URL', type: 'string' },
        {
            name: 'socialLinks', title: 'Social Links', type: 'object',
            fields: [
                { name: 'instagram', title: 'Instagram URL', type: 'url' },
                { name: 'facebook', title: 'Facebook URL', type: 'url' },
                { name: 'youtube', title: 'YouTube URL', type: 'url' },
            ],
        },
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text' },
    ],
}

export default siteSettings
