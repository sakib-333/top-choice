import { PublicNavbar } from "@/components/PublicNavbar"
import { Outlet } from "react-router-dom"

const UserLayout = () => {
  return (
    <div>
        <PublicNavbar />
        <div className="container mx-auto mt-4 px-4">
            <Outlet />
        </div>

    </div>
  )
}

export default UserLayout