import type { CollectionConfig } from 'payload'

import { editorsAndAdmins } from '../access/roles'

export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    create: editorsAndAdmins,
    delete: editorsAndAdmins,
    read: () => true,
    update: editorsAndAdmins,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
    { name: 'bio', type: 'textarea' },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
