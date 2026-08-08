import {
    Heart,
    LogOut,
    Package,
    Settings,
    User as UserIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/config/routes';
import { useAuth } from '@/context/AuthContext';

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type PublicNavbarActionsProps = {
    onNavigate?: () => void;
};

/*──1. Helper Functions───────────────────────────*/
const getInitials = (
    name: string,
    email?: string | null,
) => {
    const initials = name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return initials || email?.[0]?.toUpperCase() || 'U';
};

/*──2. Dropdown Styles────────────────────────────*/
const dropdownItemClassName =
    'cursor-pointer hover:bg-primary focus:bg-primary data-[highlighted]:bg-primary';

const logoutItemClassName =
    'cursor-pointer hover:bg-accent focus:bg-accent';

/*──3. Component──────────────────────────────────*/
export function PublicNavbarActions({
    onNavigate,
}: PublicNavbarActionsProps) {
    const {
        user,
        convexUser,
        handleLogout,
    } = useAuth();

    const navigate = useNavigate();

    /*──4. User Information───────────────────────────*/
    const displayName = convexUser
        ? `${convexUser.firstName} ${convexUser.lastName}`.trim()
        : user?.displayName || '';

    const displayEmail =
        convexUser?.email ||
        user?.email ||
        '';

    const avatarUrl =
        convexUser?.avatar ||
        user?.photoURL ||
        '';

    const fallback = getInitials(
        displayName,
        displayEmail,
    );

    /*──5. Handlers───────────────────────────────────*/
    const handleNavigate = (path: string) => {
        onNavigate?.();
        navigate(path);
    };

    const handleLogoutClick = async () => {
        onNavigate?.();
        await handleLogout();
    };

    /*──6. Logged Out State───────────────────────────*/
    if (!user) {
        return (
            <Button
                type="button"
                onClick={() =>
                    handleNavigate(ROUTES.SIGN_IN)
                }
            >
                Sign In
            </Button>
        );
    }

    /*──8. Desktop Profile Dropdown───────────────────*/
    return (
        <div className="flex items-center">
            <DropdownMenu>
                <DropdownMenuTrigger
                    className="flex rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label="Open profile menu"
                >
                    <Avatar className="h-9 w-9">
                        <AvatarImage
                            src={avatarUrl}
                            alt={
                                displayName ||
                                'User avatar'
                            }
                        />

                        <AvatarFallback>
                            {fallback}
                        </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    className="mt-4 w-56"
                >
                    {/*──9. User Details──────────────────────────────*/}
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

                    {/*──10. General User Routes──────────────────────*/}
                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() =>
                            handleNavigate(
                                ROUTES.PROFILE,
                            )
                        }
                    >
                        <UserIcon className="h-4 w-4" />

                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() =>
                            handleNavigate(
                                ROUTES.MY_ORDERS,
                            )
                        }
                    >
                        <Package className="h-4 w-4" />

                        My Orders
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() =>
                            handleNavigate(
                                ROUTES.WISHLIST,
                            )
                        }
                    >
                        <Heart className="h-4 w-4" />

                        Wishlist
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className={dropdownItemClassName}
                        onClick={() =>
                            handleNavigate(
                                ROUTES.SETTINGS,
                            )
                        }
                    >
                        <Settings className="h-4 w-4" />

                        Settings
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    {/*──11. Logout───────────────────────────────────*/}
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