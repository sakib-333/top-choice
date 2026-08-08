import {
    Heart,
    LogOut,
    Package,
    Settings,
    User as UserIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type PublicNavbarActionsProps = {
    variant?: "desktop" | "mobile";
    onNavigate?: () => void;
};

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

const dropdownItemClassName =
    "cursor-pointer hover:bg-primary focus:bg-primary data-[highlighted]:bg-primary";

const logoutItemClassName =
    "cursor-pointer hover:bg-accent focus:bg-accent";

export function PublicNavbarActions({
    variant = "desktop",
    onNavigate,
}: PublicNavbarActionsProps) {
    const { user, convexUser, handleLogout } = useAuth();
    const navigate = useNavigate();

    const isMobile = variant === "mobile";

    const displayName = convexUser
        ? `${convexUser.firstName} ${convexUser.lastName}`.trim()
        : user?.displayName || "";

    const displayEmail = convexUser?.email || user?.email || "";
    const avatarUrl = convexUser?.avatar || user?.photoURL || "";
    const fallback = getInitials(displayName, displayEmail);

    const handleNavigate = (path: string) => {
        onNavigate?.();
        navigate(path);
    };

    const handleLogoutClick = async () => {
        onNavigate?.();
        await handleLogout();
    };

    if (!user) {
        return (
            <Button
                type="button"
                className={cn(isMobile && "w-full")}
                onClick={() => handleNavigate(ROUTES.SIGN_IN)}
            >
                Sign In
            </Button>
        );
    }

    if (isMobile) {
        return (
            <div className="flex flex-col gap-1">
                {/*──4. General User Routes─────────────────────────*/}
                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.PROFILE)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <UserIcon className="h-4 w-4" />
                    Profile
                </button>

                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.MY_ORDERS)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <Package className="h-4 w-4" />
                    My Orders
                </button>

                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.WISHLIST)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <Heart className="h-4 w-4" />
                    Wishlist
                </button>

                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.SETTINGS)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <Settings className="h-4 w-4" />
                    Settings
                </button>

                <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </button>
            </div>
        );
    }

    return (
        <div className="ml-auto flex items-center md:ml-0">
            <DropdownMenu>
                <DropdownMenuTrigger
                    className="flex rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label="Open profile menu"
                >
                    <Avatar className="h-9 w-9">
                        <AvatarImage
                            src={avatarUrl}
                            alt={displayName || "User avatar"}
                        />
                        <AvatarFallback>{fallback}</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    className="mt-4 w-56"
                >
                    <div className="px-2 py-1.5">
                        <span className="block truncate text-sm font-medium text-foreground">
                            {displayName || "Profile"}
                        </span>

                        {displayEmail && (
                            <span className="block truncate text-xs text-muted-foreground">
                                {displayEmail}
                            </span>
                        )}
                    </div>

                    <DropdownMenuSeparator />

                    {/*──4. General User Routes─────────────────────────*/}
                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() => handleNavigate(ROUTES.PROFILE)}
                    >
                        <UserIcon className="h-4 w-4" />
                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() => handleNavigate(ROUTES.MY_ORDERS)}
                    >
                        <Package className="h-4 w-4" />
                        My Orders
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() => handleNavigate(ROUTES.WISHLIST)}
                    >
                        <Heart className="h-4 w-4" />
                        Wishlist
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() => handleNavigate(ROUTES.SETTINGS)}
                    >
                        <Settings className="h-4 w-4" />
                        Settings
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        className={logoutItemClassName}
                        onClick={handleLogoutClick}
                    >
                        <LogOut className="h-4 w-4" />
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}