import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { PublicNavbarActions } from '@/components/PublicNavbarActions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function PublicNavbar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    return (
        <>
            {/* Fixed Navbar */}
            <header className="fixed top-0 right-0 left-0 z-50 border-b bg-background/95 backdrop-blur">
                <div className="container mx-auto flex h-16 w-full items-center gap-4 px-4 sm:px-6">
                    {/* Mobile Hamburger */}
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setIsSidebarOpen(true)}
                        aria-label="Open navigation menu"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>

                    {/* Logo */}
                    <NavLink
                        to="/"
                        className="shrink-0 text-xl font-bold tracking-tight"
                    >
                        {/* TopChoice */}
                        <span className="text-red-500">Top</span>
                        <span className="text-primary">Choice</span>
                    </NavLink>

                    {/* Desktop Search */}
                    <div className="hidden flex-1 md:block">
                        <div className="relative">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="pl-9"
                            />
                        </div>
                    </div>

                    <PublicNavbarActions />
                </div>
            </header>

            {/* Mobile Sidebar Backdrop */}
            <div
                className={[
                    'fixed inset-0 z-60 bg-black/50 transition-opacity duration-300 md:hidden',
                    isSidebarOpen
                        ? 'visible opacity-100'
                        : 'invisible opacity-0',
                ].join(' ')}
                onClick={closeSidebar}
                aria-hidden="true"
            />

            {/* Mobile Sidebar */}
            <aside
                className={[
                    'fixed top-0 left-0 z-70 flex h-dvh w-72 flex-col border-r bg-background shadow-xl transition-transform duration-300 md:hidden',
                    isSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full',
                ].join(' ')}
                aria-hidden={!isSidebarOpen}
            >
                {/* Sidebar Header */}
                <div className="flex h-16 items-center justify-between border-b px-4">
                    <NavLink
                        to="/"
                        className="text-xl font-bold tracking-tight"
                        onClick={closeSidebar}
                    >
                        TopChoice
                    </NavLink>

                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={closeSidebar}
                        aria-label="Close navigation menu"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                {/* Mobile Search */}
                <div className="border-b p-4">
                    <div className="relative">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            type="search"
                            placeholder="Search products..."
                            className="pl-9"
                        />
                    </div>
                </div>

                <div className="flex-1" />

                {/* Sidebar Sign In / User Actions */}
                <div className="mt-auto border-t p-4">
                    <PublicNavbarActions variant="mobile" onNavigate={closeSidebar} />
                </div>
            </aside>

            {/* Prevent content from hiding behind fixed navbar */}
            <div className="h-16" />
        </>
    );
}
