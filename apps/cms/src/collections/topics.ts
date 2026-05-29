import type { CollectionConfig } from 'payload'

import { editorsAndAdmins } from '../access/roles'

export const Topics: CollectionConfig = {
  slug: 'topics',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    create: editorsAndAdmins,
    delete: editorsAndAdmins,
    read: () => true,
    update: editorsAndAdmins,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'articles',
      type: 'relationship',
      hasMany: true,
      relationTo: 'articles',
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}
