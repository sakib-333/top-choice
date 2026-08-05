import {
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

type AccountNavItem = {
    label: string;
    to: string;
    icon: LucideIcon;
};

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
            <PublicNavbar />

            <main className="mx-auto grid min-h-[calc(100vh-20rem)] max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                <aside className="h-fit overflow-hidden border-r">
                    <div className="flex items-center gap-3 p-4">
                        <Avatar className="size-12">
                            <AvatarImage src={avatarUrl} alt={displayName} />
                            <AvatarFallback>{fallback}</AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Hello</p>
                            <p className="truncate text-sm font-semibold">{displayName}</p>
                        </div>
                    </div>

                    <nav className="p-2">
                        {accountNavItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        cn(
                                            "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition-colors",
                                            "hover:bg-muted hover:text-foreground",
                                            isActive && "text-primary",
                                        )
                                    }
                                >
                                    <Icon className="size-4" />
                                    {item.label}
                                </NavLink>
                            );
                        })}

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <LogOut className="size-4" />
                            Logout
                        </button>
                    </nav>
                </aside>

                <section className="min-w-0">
                    <Outlet />
                </section>
            </main>
        </div>
    );
};

export default UserLayout;