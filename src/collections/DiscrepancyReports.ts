import type { CollectionConfig } from "payload"

export const DiscrepancyReports: CollectionConfig = {
    slug: 'discrepancy-reports',
    admin: {
        useAsTitle: 'issueDescription',
    },
    access: {
        read: ({ req: { user } }) => !!user,
        create: ({ req: { user } }) => !!user,
        update: ({ req: { user } }) => 
            user?.role === 'admin' || user?.role === 'manager',
        
       delete: ({ req: { user } }) => user?.role === 'admin',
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
            name: 'reportedBy',
            type: 'relationship',
            relationTo: 'users',
            required: true,
            label: 'Reported By',
        },
        {
            name: 'issueDescription',
            type: 'textarea',
            required: true,
            label: 'Issue Description',
        },
        {
            name: 'priority',
            type: 'select',
            required: true,
            label: 'Priority',
            options: [
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
                { label: 'Critical', value: 'critical' },
                
            ],
            defaultValue: 'medium',
        },
        {
            name: 'approvalStatus',
            type: 'select',
            label: 'Approval Status',
            options: [
                { label: 'pending', value: 'pending' },
                { label: 'Approved', value: 'approved' },
                { label: 'Rejected', value: 'rejected' },
            ],
            defaultValue: 'pending',
            access: {
                update: ({ req: { user } }) => {
                    return user?.role === 'admin' || user?.role === 'manager'
                },
            },
        },
        
    ],
}