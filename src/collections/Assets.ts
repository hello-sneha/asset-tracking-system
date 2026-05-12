import type { CollectionConfig } from "payload"

export const Assets: CollectionConfig = {
    slug: 'assets',
    admin: {
        useAsTitle: 'assetName',
    },
    fields: [
        {
            name: 'assetName',
            type: 'text',
            required: true,
            label: 'Asset Name',
        },
        {
            name: 'assetCode',
            type: 'text',
            label: 'Asset Code',
            admin: {
                readOnly: true,
            },
        },
        {
            name: 'category',
            type: 'select',
            required: true,
            label: 'Category',
            options: [
                { label: 'Electronics', value: 'electronics' },
                { label: 'Furniture', value: 'furniture' },
                { label: 'Vehicles', value: 'vehicles' },
                { label: 'Equipment', value: 'equipment' },
                { label: 'Other', value: 'other' },
            ],
        },
        {
            name: 'quantity',
            type: 'number',
            required: true,
            label: 'Quantity',
            min: 0,
        },
        {
            name: 'status',
            type: 'select',
            label: 'Status',
            options: [
              { label : 'Available', value: 'available' },
              { label : 'Low Stock', value: 'low_stock' },
              { label : 'Out of Stock', value: 'out_of_stock'},
            ],
            defaultValue: 'available',
            admin: {
                readOnly: true,
            },
        },
        {
            name: 'assetImage',
            type: 'upload',
            relationTo: 'media',
            label: 'Asset Image',
        },
        {
            name: 'description',
            type: 'textarea',
            label: 'Description',
        },
    ],
    access: {
        read: ({ req : { user } }) => !!user,
        create: ({ req: { user } }) =>
            user?.role === 'admin' || user?.role === 'manager',
        update: ({ req: { user } }) =>
            user?.role === 'admin' || user?.role === 'manager',
         delete: ({ req: { user } }) => user?.role === 'admin',   
    },
    hooks: {
        beforeChange: [
            ({ data, operation }) => {
                if ( operation === 'create'){
                    const timestamp = Date.now()
                    const random = Math.floor(Math.random() * 1000)
                    data.assetCode = `AST-${timestamp}-${random}`
                }

                if ( data.quantity === 0) {
                    data.status = 'out_of_stock'
                } else if ( data.quantity <= 5) {
                    data.status = 'low_stock'
                }else {
                    data.status = 'available'
                }
                return data
            },
        ],
    },
}