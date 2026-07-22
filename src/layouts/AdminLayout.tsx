import { Outlet } from "react-router-dom"

const AdminLayout = () => {
  return (
    <>
        <h1>Admin Header</h1>
        <div>
            <h1>Admin Sidebar</h1>
            <main>
                <Outlet />
            </main>
        </div>
        <h1>Admin Footer</h1>
    </>
  )
}

export default AdminLayout