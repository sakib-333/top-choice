import { Outlet } from "react-router-dom";

const UserLayout = () => {
    return (
        <>
            {/* Header */}
            <header>
                <h1>User Header</h1>
            </header>

            {/* Breadcrumb */}
            <section>
                <h2>Breadcrumb</h2>
            </section>

            {/* Main Content */}
            <main className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-6">
                {/* Sidebar */}
                <aside className="w-64 shrink-0">
                    <h2>User Sidebar</h2>
                </aside>

                {/* Page Content */}
                <section className="min-w-0 flex-1">
                    <Outlet />
                </section>
            </main>

            {/* Footer */}
            <footer>
                <h1>User Footer</h1>
            </footer>
        </>
    );
};

export default UserLayout;