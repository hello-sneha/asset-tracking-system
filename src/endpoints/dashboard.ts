import { PayloadHandler } from "payload"

export const dashboardStats: PayloadHandler = async (req) => {
    const payload = req.payload

    const users = await payload.find( { collection: 'users' })
    const assets = await payload.find( { collection: 'assets' })
    const logs = await payload.find( { collection: 'inventory-logs' })
    const reports = await payload.find( { collection: 'discrepancy-reports' })

    const availableAssets = assets.docs.filter(
        (a: any) => a.status === 'available'
    ).length

    const lowStockAssets = assets.docs.filter(
        (a: any) => a.status === 'low_stock'
    ).length

    const outOfStockAssets = assets.docs.filter(
        (a: any) => a.status === 'out_of_stock'
    ).length

    const pendingReports = reports.docs.filter(
        (r: any) => r.approvalStatus === 'pending'
    ).length

    return Response.json({
        success: true,
        stats: {
            totalUsers: users.totalDocs,
            totalAssets: assets.totalDocs,
            totalLogs: logs.totalDocs,
            totalReports: reports.totalDocs,
            assetStatus: {
                available: availableAssets,
                lowStock: lowStockAssets,
                outOfStock: outOfStockAssets,
            },
            pendingReports,

        },
    })
}