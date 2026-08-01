import { LogOut, Menu, Search, User as UserIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';

const navItemClass = ({ isActive }: { isActive: boolean }) =>
    [
        'text-sm font-medium transition-colors',
        isActive
            ? 'text-primary underline underline-offset-4'
            : 'text-muted-foreground hover:text-primary',
    ].join(' ');

export function PublicNavbar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { user, convexUser, handleLogout } = useAuth();
    const userMenuRef = useRef<HTMLDivElement>(null);

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    const closeUserMenu = () => {
        setIsUserMenuOpen(false);
    };


    // Close user menu on outside click
    useEffect(() => {
        if (!isUserMenuOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                userMenuRef.current &&
                !userMenuRef.current.contains(event.target as Node)
            ) {
                closeUserMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, [isUserMenuOpen]);

    return (
        <>
            {/* Fixed Navbar */}
            <header className="fixed top-0 right-0 left-0 z-50 border-b bg-background/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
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

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-6 md:flex">
                        <NavLink
                            to="/"
                            end
                            className={navItemClass}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/about"
                            className={navItemClass}
                        >
                            About
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className={navItemClass}
                        >
                            Contact
                        </NavLink>
                    </nav>

                    {/* Sign In / User Avatar */}
                    {user ? (
                        <div
                            className="relative ml-auto md:ml-0"
                            ref={userMenuRef}
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setIsUserMenuOpen((prev) => !prev)
                                }
                                className="flex items-center rounded-full ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                aria-label="Open user menu"
                                aria-haspopup="true"
                                aria-expanded={isUserMenuOpen}
                            >
                                <img
                                    src={convexUser?.avatar}
                                    alt={
                                        convexUser
                                            ? `${convexUser.firstName} ${convexUser.lastName}`
                                            : 'User avatar'
                                    }
                                    className="h-9 w-9 rounded-full border object-cover"
                                />
                            </button>

                            {/* Dropdown Menu */}
                            <div
                                className={[
                                    'absolute right-0 mt-2 w-48 origin-top-right rounded-md border bg-background py-1 shadow-lg transition-all duration-150',
                                    isUserMenuOpen
                                        ? 'visible scale-100 opacity-100'
                                        : 'invisible scale-95 opacity-0',
                                ].join(' ')}
                            >
                                {convexUser && (
                                    <div className="border-b px-4 py-2">
                                        <p className="truncate text-sm font-medium">
                                            {convexUser.firstName}{' '}
                                            {convexUser.lastName}
                                        </p>
                                        <p className="truncate text-xs text-muted-foreground">
                                            {convexUser.email}
                                        </p>
                                    </div>
                                )}

                                <Link
                                    to="/profile"
                                    onClick={closeUserMenu}
                                    className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                    <UserIcon className="h-4 w-4" />
                                    Profile
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Button className="ml-auto md:ml-0">
                            <Link to="/signin">Sign In</Link>
                        </Button>
                    )}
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

                {/* Mobile Navigation */}
                <nav className="flex flex-col gap-1 p-4">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            [
                                'rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            ].join(' ')
                        }
                        onClick={closeSidebar}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            [
                                'rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            ].join(' ')
                        }
                        onClick={closeSidebar}
                    >
                        About
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            [
                                'rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            ].join(' ')
                        }
                        onClick={closeSidebar}
                    >
                        Contact
                    </NavLink>
                </nav>

                {/* Sidebar Sign In / Profile & Logout */}
                <div className="mt-auto border-t p-4">
                    {user ? (
                        <div className="flex flex-col gap-1">
                            <Link
                                to="/profile"
                                onClick={closeSidebar}
                                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <UserIcon className="h-4 w-4" />
                                Profile
                            </Link>

                            <button
                                type="button"
                                onClick={() => {
                                    closeSidebar();
                                    handleLogout();
                                }}
                                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Button className="w-full">
                            <Link to="/signin" onClick={closeSidebar}>
                                Sign In
                            </Link>
                        </Button>
                    )}
                </div>
            </aside>

            {/* Prevent content from hiding behind fixed navbar */}
            <div className="h-16" />
        </>
    );
}