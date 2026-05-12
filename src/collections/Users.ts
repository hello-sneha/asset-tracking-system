import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'name',
  },
  auth: true,
  access: {
  read: ({ req: { user } }) => !!user,
  create: ({ req: { user } }) => user?.role === 'admin',
  update: ({ req: { user } }) => user?.role === 'admin',
  delete: ({ req: { user } }) => user?.role === 'admin',
},
  fields: [
    {
     name: 'name',
     type: 'text',
     required: true,
     label: 'Full Name',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      label: 'role',
      options: [
        { label: 'Admin', value: 'admin'},
        { label: 'Manager', value: 'manager'},
        { label: 'Staff', value: 'staff' },
      ],
      defaultValue: 'staff'
    }
  ],
}
