import { PublicNavbar } from "@/components/PublicNavbar"
import { Outlet } from "react-router-dom"

const PublicLayout = () => {
    return (
        <>
            <PublicNavbar />

            <main className="min-h-screen mx-auto container pt-6 px-2">
                <Outlet />
            </main>
            
            <h1>Footer</h1>
        </>
    )
}

export default PublicLayout