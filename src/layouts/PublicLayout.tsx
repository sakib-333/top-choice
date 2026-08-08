import { PublicNavbar } from "@/components/PublicNavbar"
import { Outlet } from "react-router-dom"

const PublicLayout = () => {
    return (
        <>
            <PublicNavbar />

            <main className="container mx-auto min-h-screen min-w-0 px-4 py-6 sm:px-6 lg:py-8">
                <Outlet />
            </main>
            
            <h1>Footer</h1>
        </>
    )
}

export default PublicLayout
