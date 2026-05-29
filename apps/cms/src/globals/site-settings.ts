import type { GlobalConfig } from 'payload'

import { editorsAndAdmins } from '../access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  access: {
    read: () => true,
    update: editorsAndAdmins,
  },
  fields: [
    { name: 'siteName', type: 'text', required: true },
    {
      name: 'defaultSeo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
    {
      name: 'navigationCategories',
      type: 'relationship',
      hasMany: true,
      relationTo: 'categories',
    },
    { name: 'footerText', type: 'textarea' },
  ],
}
