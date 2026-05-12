import { CollectionConfig, Payload } from "payload"
export const InventoryLogs: CollectionConfig = {
    slug: 'inventory-logs',
    admin: {
        useAsTitle: 'actionType',
    },
    access: {
      read: ({ req: { user } }) => !!user,
      create: ({ req: { user} }) => !!user,
      update: ( { req: { user } }) => 
        user?.role === 'admin' || user?.role ==='manager',
      delete: ({ req: {user} }) => user?.role ==='admin',
    },
    fields: [
        {
            name: 'asset',
            type: 'relationship',
            relationTo: 'assets',
            required: true,
            label: 'Asset',
        },
        {
            name: 'staff',
            type: 'relationship',
            relationTo: 'users',
            required: true,
            label: 'Staff',
        },
        {
            name: 'actionType',
            type: 'select',
            required: true,
            label: 'Action Type',
            options: [
                { label : 'Stock In', value: 'stock_in' },
                { label : 'Stock Out', value: 'stock_out' },
                { label : 'Transfer', value: 'transfer' },
                { label : 'Maintenance', value: 'maintenance' },
            ],
        },
        {
            name: 'quantity',
            type: 'number',
            required: true,
            label: 'Quantity',
            min: 1,
        },
        {
            name: 'remarks',
            type: 'textarea',
            label: 'Remarks'
        },
        {
            name: 'date',
            type: 'date',
            required: true,
            label: 'Date',
            defaultValue: () => new Date(). toISOString(),
        },
    ],
    
}