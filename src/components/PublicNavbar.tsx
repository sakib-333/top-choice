import {
    Menu,
    Search,
    ShoppingCart,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { PublicNavbarActions } from '@/components/PublicNavbarActions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';
import { ROUTES } from '@/config/routes';

export function PublicNavbar() {
    /*──1. State──────────────────────────────────────*/
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { cartCount } = useCart();

    const navigate = useNavigate();

    /*──2. Navigation Items───────────────────────────*/
    const navItems = [
        {
            label: 'Home',
            path: '/',
        },
        {
            label: 'About',
            path: '/about',
        },
        {
            label: 'Contact',
            path: '/contact',
        },
    ];

    /*──3. Handlers───────────────────────────────────*/
    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    const handleCartClick = () => {
        navigate(ROUTES.MY_CART);
    };

    /*──4. Navbar Content─────────────────────────────*/
    return (
        <>
            {/*──5. Fixed Navbar────────────────────────────────*/}
            <header className="fixed top-0 right-0 left-0 z-50 border-b bg-background/95 backdrop-blur">
                <div className="container mx-auto flex h-16 w-full items-center justify-between gap-4 px-4">
                    {/*──6. Mobile Hamburger────────────────────────────*/}
                    <div className="flex items-center gap-2">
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

                        {/*──7. Site Logo───────────────────────────────────*/}
                        <NavLink
                            to="/"
                            className="shrink-0 text-xl font-bold tracking-tight"
                        >
                            <span className="text-red-500">
                                Top
                            </span>

                            <span className="text-primary">
                                Choice
                            </span>
                        </NavLink>
                    </div>

                    {/*──8. Desktop Navigation───────────────────────────*/}
                    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    cn(
                                        'relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                                        isActive &&
                                        'text-primary border-b border-primary',
                                    )
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/*──9. Right Side Actions────────────────────────────*/}
                    <div className="ml-auto flex items-center gap-1 sm:gap-2">
                        {/* Search */}
                        <Dialog>
                            <DialogTrigger
                                render={
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Search products"
                                    >
                                        <Search className="h-5 w-5" />
                                    </Button>
                                }
                            />

                            <DialogContent className="sm:max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle>Search Products</DialogTitle>

                                    <DialogDescription>
                                        Find products from TopChoice.
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-6">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            type="search"
                                            placeholder="Search products..."
                                            className="h-11 pl-9"
                                            autoFocus
                                        />
                                    </div>

                                    <div className="py-10 text-center">
                                        <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground/50" />

                                        <p className="text-sm text-muted-foreground">
                                            Start typing to search for products.
                                        </p>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>

                        {/* Cart */}
                        <div className="relative inline-flex">
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={handleCartClick}
                                aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
                                className="relative h-10 w-10 rounded-full text-foreground"
                            >
                                <ShoppingCart className="h-5.25 w-5.25" />

                                {cartCount > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-4.75 min-w-4.75 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold leading-none text-primary-foreground shadow-md ring-2 ring-background">
                                        {cartCount > 99 ? "99+" : cartCount}
                                    </span>
                                )}
                            </Button>
                        </div>

                        {/* Login / Profile */}
                        <PublicNavbarActions />
                    </div>
                </div>
            </header>

            {/*──10. Mobile Sidebar Backdrop───────────────────*/}
            <div
                className={cn(
                    'fixed inset-0 z-60 bg-black/50 transition-opacity duration-300 md:hidden',
                    isSidebarOpen
                        ? 'visible opacity-100'
                        : 'invisible opacity-0',
                )}
                onClick={closeSidebar}
                aria-hidden="true"
            />

            {/*──11. Mobile Sidebar────────────────────────────*/}
            <aside
                className={cn(
                    'fixed top-0 left-0 z-70 flex h-dvh w-64 flex-col border-r bg-background shadow-xl transition-transform duration-300 md:hidden',
                    isSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full',
                )}
                aria-hidden={!isSidebarOpen}
            >
                {/*──12. Sidebar Header─────────────────────────────*/}
                <div className="flex h-16 items-center justify-between border-b px-4">
                    <NavLink
                        to="/"
                        className="text-xl font-bold tracking-tight"
                        onClick={closeSidebar}
                    >
                        <span className="text-red-500">
                            Top
                        </span>

                        <span className="text-primary">
                            Choice
                        </span>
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

                {/*──13. Sidebar Navigation─────────────────────────*/}
                <nav className="flex flex-col gap-1 p-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={closeSidebar}
                            className={({ isActive }) =>
                                cn(
                                    'flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary hover:text-background',
                                    isActive &&
                                    'bg-primary text-background',
                                )
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex-1" />
            </aside>

            {/*──18. Navbar Spacer──────────────────────────────*/}
            <div className="h-16" />
        </>
    );
}