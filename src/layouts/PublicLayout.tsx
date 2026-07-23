import { PublicNavbar } from "@/components/PublicNavbar"
import { Outlet } from "react-router-dom"

const PublicLayout = () => {
    return (
        <>
            <PublicNavbar />

            <main>
                <Outlet />
            </main>
            
            <h1>Footer</h1>
        </>
    )
}

export default PublicLayout