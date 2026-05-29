import type { CollectionConfig } from 'payload'

import { admins } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    create: admins,
    delete: admins,
    read: admins,
    update: admins,
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      defaultValue: 'author',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Author', value: 'author' },
      ],
      required: true,
    },
    {
      name: 'displayName',
      type: 'text',
    },
  ],
}
