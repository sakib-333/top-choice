import { PublicNavbar } from "@/components/PublicNavbar";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
    return (
        <>
            {/* Header */}
            <PublicNavbar />

            {/* Main Content */}
            <main className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-6">
                <Outlet />
            </main>

            {/* Footer */}
            <footer>
                <h1>User Footer</h1>
            </footer>
        </>
    );
};

export default UserLayout;