/*──1. Imports──────────────────────────────────────────────────────────────*/

import {
    ChevronRight,
    Heart,
    KeyRound,
    LayoutDashboard,
    LogOut,
    MessageCircle,
    Package,
    ShoppingBag,
    User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { PublicNavbar } from "@/components/PublicNavbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

/*──2. Types────────────────────────────────────────────────────────────────*/

type AccountNavItem = {
    label: string;
    to: string;
    icon: LucideIcon;
};

/*──3. Navigation Items─────────────────────────────────────────────────────*/

const accountNavItems: AccountNavItem[] = [
    {
        label: "Dashboard",
        to: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
    },
    {
        label: "My Account",
        to: ROUTES.PROFILE,
        icon: User,
    },
    {
        label: "My Orders",
        to: ROUTES.MY_ORDERS,
        icon: ShoppingBag,
    },
    {
        label: "Messages",
        to: ROUTES.MESSAGES,
        icon: MessageCircle,
    },
    {
        label: "My Cart",
        to: ROUTES.MY_CART,
        icon: Package,
    },
    {
        label: "Wishlist",
        to: ROUTES.WISHLIST,
        icon: Heart,
    },
    {
        label: "Settings",
        to: ROUTES.SETTINGS,
        icon: KeyRound,
    },
];

/*──4. Helper Functions─────────────────────────────────────────────────────*/

const getInitials = (name: string, email?: string | null) => {
    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    return initials || email?.[0]?.toUpperCase() || "U";
};

/*──5. Component────────────────────────────────────────────────────────────*/

const UserLayout = () => {
    const { user, convexUser, handleLogout } = useAuth();

    const displayName = convexUser
        ? `${convexUser.firstName} ${convexUser.lastName}`.trim()
        : user?.displayName || "TopChoice User";

    const displayEmail = convexUser?.email || user?.email || "";

    const avatarUrl = convexUser?.avatar || user?.photoURL || "";

    const fallback = getInitials(displayName, displayEmail);

    return (
        <div className="min-h-screen bg-background">
            {/*──6. Navbar────────────────────────────────────────────────────*/}
            <PublicNavbar />

            {/*──7. Main Layout──────────────────────────────────────────────*/}
            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                <div className="grid min-h-[calc(100vh-9rem)] overflow-hidden rounded-xl border bg-background lg:grid-cols-[280px_minmax(0,1fr)]">

                    {/*──8. Sidebar──────────────────────────────────────────*/}
                    <aside className="flex flex-col border-r">

                        {/*──8.1 User Info──────────────────────────────────*/}
                        <div className="border-b p-6">
                            <div className="flex items-center gap-4">
                                <Avatar className="size-14 border">
                                    <AvatarImage
                                        src={avatarUrl}
                                        alt={displayName}
                                    />
                                    <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                                        {fallback}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="min-w-0">
                                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        Welcome Back
                                    </p>

                                    <p className="truncate text-base font-semibold">
                                        {displayName}
                                    </p>

                                    {displayEmail && (
                                        <p className="truncate text-xs text-muted-foreground">
                                            {displayEmail}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/*──8.2 Navigation─────────────────────────────────*/}
                        <nav className="flex-1 space-y-1 p-4">
                            {accountNavItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        className={({ isActive }) =>
                                            cn(
                                                "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all",
                                                "text-muted-foreground hover:bg-muted hover:text-foreground",
                                                isActive &&
                                                "bg-primary/10 text-primary",
                                            )
                                        }
                                    >
                                        <Icon className="size-4 shrink-0" />

                                        <span className="flex-1">
                                            {item.label}
                                        </span>

                                        <ChevronRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                                    </NavLink>
                                );
                            })}
                        </nav>

                        {/*──8.3 Logout─────────────────────────────────────*/}
                        <div className="mt-auto border-t p-4">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                            >
                                <LogOut className="size-4" />
                                <span>Logout</span>
                            </button>
                        </div>
                    </aside>

                    {/*──9. Page Content────────────────────────────────────*/}
                    <section className="min-w-0 p-6 lg:p-8">
                        <Outlet />
                    </section>
                </div>
            </main>
        </div>
    );
};

export default UserLayout;