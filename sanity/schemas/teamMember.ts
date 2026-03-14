const teamMember = {
    name: 'teamMember',
    title: 'Team Member',
    type: 'document' as const,
    fields: [
        { name: 'name', title: 'Name', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
        { name: 'role', title: 'Role', type: 'string' },
        { name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } },
        { name: 'bio', title: 'Bio', type: 'text' },
    ],
}

export default teamMember
