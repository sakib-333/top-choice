import { PublicNavbar } from "@/components/PublicNavbar"
import { Outlet } from "react-router-dom"

const PublicLayout = () => {
    return (
        <>
            <PublicNavbar />

            <main className="min-h-screen mx-auto max-w-7xl px-4 pt-6">
                <Outlet />
            </main>
            
            <h1>Footer</h1>
        </>
    )
}

export default PublicLayout