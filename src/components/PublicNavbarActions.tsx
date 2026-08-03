import {
    Bell,
    Cuboid,
    HeartPlus,
    LogOut,
    Settings,
    ShoppingCart,
    User as UserIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/config/routes';
import { cn } from '@/lib/utils';

type PublicNavbarActionsProps = {
    variant?: 'desktop' | 'mobile';
    onNavigate?: () => void;
};

const getInitials = (name: string, email?: string | null) => {
    const initials = name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return initials || email?.[0]?.toUpperCase() || 'U';
};

const dropdownItemClassName = 'cursor-pointer hover:bg-primary focus:bg-primary data-[highlighted]:bg-primary';

const logoutItemClassName = 'cursor-pointer hover:bg-accent focus:bg-accent ';

export function PublicNavbarActions({
    variant = 'desktop',
    onNavigate,
}: PublicNavbarActionsProps) {
    const { user, convexUser, handleLogout } = useAuth();
    const navigate = useNavigate();
    const isMobile = variant === 'mobile';

    const displayName = convexUser
        ? `${convexUser.firstName} ${convexUser.lastName}`.trim()
        : user?.displayName || '';

    const displayEmail = convexUser?.email || user?.email || '';
    const avatarUrl = convexUser?.avatar || user?.photoURL || '';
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
                className={cn(isMobile && 'w-full')}
                onClick={() => handleNavigate(ROUTES.SIGN_IN)}
            >
                Sign In
            </Button>
        );
    }

    if (isMobile) {
        return (
            <div className="flex flex-col gap-1">
                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.MESSAGES)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <Bell className="h-4 w-4" />
                    Bell
                </button>

                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.MY_CART)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <ShoppingCart className="h-4 w-4" />
                    Cart
                </button>

                <button
                    type="button"
                    onClick={() => handleNavigate(ROUTES.PROFILE)}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <UserIcon className="h-4 w-4" />
                    Profile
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
        <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Button
                type="button"
                variant="link"
                size="icon"
                onClick={() => handleNavigate(ROUTES.MESSAGES)}
                aria-label="Messages"
            >
                <Bell className="h-5 w-5" />
            </Button>

            <Button
                type="button"
                variant="link"
                size="icon"
                onClick={() => handleNavigate(ROUTES.MY_CART)}
                aria-label="Cart"
            >
                <ShoppingCart className="h-5 w-5" />
            </Button>

            <DropdownMenu>
                <DropdownMenuTrigger
                    className="flex rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label="Open profile menu"
                >
                    <Avatar className="h-9 w-9">
                        <AvatarImage
                            src={avatarUrl}
                            alt={displayName || 'User avatar'}
                        />
                        <AvatarFallback>{fallback}</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56 mt-4">
                    <div className="px-2 py-1.5">
                        <span className="block truncate text-sm font-medium text-foreground">
                            {displayName || 'Profile'}
                        </span>

                        {displayEmail && (
                            <span className="block truncate text-xs text-muted-foreground">
                                {displayEmail}
                            </span>
                        )}
                    </div>

                    <DropdownMenuSeparator />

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
                        <Cuboid className="h-4 w-4" />
                        My Orders
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() => handleNavigate(ROUTES.WISHLIST)}
                    >
                        <HeartPlus className="h-4 w-4" />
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