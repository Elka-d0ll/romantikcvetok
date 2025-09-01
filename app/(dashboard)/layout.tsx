import React from "react"


export const metadata = {
    title: 'dashboard',
    description: 'description'
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            DASHBOARD HEADER
            {children}
        </>
    )
}