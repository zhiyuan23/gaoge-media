import type { CollectionConfig } from 'payload'

import { editorsAndAdmins } from '../access/roles'

export const Placements: CollectionConfig = {
  slug: 'placements',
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
    {
      name: 'slot',
      type: 'select',
      options: [
        { label: 'Homepage Hero', value: 'homepageHero' },
        { label: 'Editor Picks', value: 'editorPicks' },
        { label: 'Featured Topics', value: 'featuredTopics' },
        { label: 'Category Feature', value: 'categoryFeature' },
      ],
      required: true,
    },
    {
      name: 'articles',
      type: 'relationship',
      hasMany: true,
      relationTo: 'articles',
    },
    {
      name: 'topics',
      type: 'relationship',
      hasMany: true,
      relationTo: 'topics',
    },
  ],
}
