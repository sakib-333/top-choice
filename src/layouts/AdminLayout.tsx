import {
      BarChart3,
      Boxes,
      ChevronRight,
      ChevronsUpDown,
      ExternalLink,
      LayoutDashboard,
      LogOut,
      Menu,
      MessageSquareText,
      Package,
      Settings,
      ShoppingBag,
      Tags,
      Users,
      X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import {
      NavLink,
      Outlet,
      useLocation,
} from "react-router-dom";

import {
      Avatar,
      AvatarFallback,
      AvatarImage,
} from "@/components/ui/avatar";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

type AdminNavItem = {
      label: string;
      to: string;
      icon: LucideIcon;
      activePaths?: string[];
};

type AdminNavGroup = {
      label: string;
      items: AdminNavItem[];
};

const adminNavGroups: AdminNavGroup[] = [
      {
            label: "Overview",
            items: [
                  {
                        label: "Dashboard",
                        to: ROUTES.ADMIN_DASHBOARD,
                        icon: LayoutDashboard,
                  },
            ],
      },
      {
            label: "Store Management",
            items: [
                  {
                        label: "Products",
                        to: ROUTES.ADMIN_PRODUCTS,
                        icon: Package,
                        activePaths: [
                              ROUTES.ADMIN_PRODUCTS,
                              ROUTES.ADMIN_ADD_PRODUCT,
                              ROUTES.ADMIN_EDIT_PRODUCT,
                        ],
                  },
                  {
                        label: "Categories",
                        to: ROUTES.ADMIN_CATEGORIES,
                        icon: Tags,
                        activePaths: [
                              ROUTES.ADMIN_CATEGORIES,
                              ROUTES.ADMIN_ADD_CATEGORY,
                              ROUTES.ADMIN_EDIT_CATEGORY,
                        ],
                  },
                  {
                        label: "Orders",
                        to: ROUTES.ADMIN_ORDERS,
                        icon: ShoppingBag,
                        activePaths: [
                              ROUTES.ADMIN_ORDERS,
                              ROUTES.ADMIN_ORDER_DETAILS,
                        ],
                  },
            ],
      },
      {
            label: "Customers",
            items: [
                  {
                        label: "Users",
                        to: ROUTES.ADMIN_USERS,
                        icon: Users,
                        activePaths: [
                              ROUTES.ADMIN_USERS,
                              ROUTES.ADMIN_USER_DETAILS,
                        ],
                  },
                  {
                        label: "Reviews",
                        to: ROUTES.ADMIN_REVIEWS,
                        icon: MessageSquareText,
                  },
            ],
      },
      {
            label: "Insights",
            items: [
                  {
                        label: "Analytics",
                        to: ROUTES.ADMIN_ANALYTICS,
                        icon: BarChart3,
                  },
            ],
      },
      {
            label: "System",
            items: [
                  {
                        label: "Settings",
                        to: ROUTES.ADMIN_SETTINGS,
                        icon: Settings,
                  },
            ],
      },
];

const getInitials = (
      name: string,
      email?: string | null,
) => {
      const initials = name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase();

      return initials || email?.[0]?.toUpperCase() || "A";
};

const routeMatches = (
      pathname: string,
      route: string,
) => {
      if (route === ROUTES.ADMIN_DASHBOARD) {
            return pathname === ROUTES.ADMIN_DASHBOARD;
      }

      const pattern = route
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            .replace(/:[^/]+/g, "[^/]+");

      return new RegExp(`^${pattern}/?$`).test(pathname);
};

const isNavItemActive = (
      pathname: string,
      item: AdminNavItem,
) => {
      const routes = item.activePaths ?? [item.to];

      return routes.some((route) =>
            routeMatches(pathname, route),
      );
};

const getAdminPageTitle = (pathname: string) => {
      const dynamicRoutes = [
            {
                  route: ROUTES.ADMIN_ADD_PRODUCT,
                  title: "Add Product",
            },
            {
                  route: ROUTES.ADMIN_EDIT_PRODUCT,
                  title: "Edit Product",
            },
            {
                  route: ROUTES.ADMIN_ADD_CATEGORY,
                  title: "Add Category",
            },
            {
                  route: ROUTES.ADMIN_EDIT_CATEGORY,
                  title: "Edit Category",
            },
            {
                  route: ROUTES.ADMIN_ORDER_DETAILS,
                  title: "Order Details",
            },
            {
                  route: ROUTES.ADMIN_USER_DETAILS,
                  title: "User Details",
            },
      ];

      const matchedDynamicRoute = dynamicRoutes.find(
            ({ route }) =>
                  routeMatches(pathname, route),
      );

      if (matchedDynamicRoute) {
            return matchedDynamicRoute.title;
      }

      for (const group of adminNavGroups) {
            const activeItem = group.items.find((item) =>
                  isNavItemActive(pathname, item),
            );

            if (activeItem) {
                  return activeItem.label;
            }
      }

      return "Admin";
};

const AdminLayout = () => {
      const {
            user,
            convexUser,
            handleLogout,
      } = useAuth();

      const location = useLocation();

      const [
            isSidebarOpen,
            setIsSidebarOpen,
      ] = useState(false);

      const [
            isProfileMenuOpen,
            setIsProfileMenuOpen,
      ] = useState(false);

      const displayName = convexUser
            ? `${convexUser.firstName} ${convexUser.lastName}`.trim()
            : user?.displayName || "Administrator";

      const displayEmail =
            convexUser?.email ||
            user?.email ||
            "";

      const avatarUrl =
            convexUser?.avatar ||
            user?.photoURL ||
            "";

      const fallback = getInitials(
            displayName,
            displayEmail,
      );

      const pageTitle = useMemo(
            () => getAdminPageTitle(location.pathname),
            [location.pathname],
      );

      const handleNavigation = () => {
            setIsSidebarOpen(false);
            setIsProfileMenuOpen(false);
      };

      return (
            <div className="min-h-screen bg-muted/30">
                  {isSidebarOpen && (
                        <button
                              type="button"
                              aria-label="Close sidebar"
                              onClick={() =>
                                    setIsSidebarOpen(false)
                              }
                              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
                        />
                  )}

                  <aside
                        className={cn(
                              "fixed inset-y-0 left-0 z-50 flex w-65 flex-col border-r bg-background transition-transform duration-300",
                              "lg:translate-x-0",
                              isSidebarOpen
                                    ? "translate-x-0"
                                    : "-translate-x-full",
                        )}
                  >
                        <div className="flex h-16 shrink-0 items-center justify-between border-b px-5">
                              <NavLink
                                    to={ROUTES.ADMIN_DASHBOARD}
                                    onClick={handleNavigation}
                                    className="flex items-center gap-3"
                              >
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                          <Boxes className="size-5" />
                                    </div>

                                    <div>
                                          <p className="text-base font-bold leading-none">
                                                TopChoice
                                          </p>

                                          <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                                Admin Panel
                                          </p>
                                    </div>
                              </NavLink>

                              <button
                                    type="button"
                                    aria-label="Close sidebar"
                                    onClick={() =>
                                          setIsSidebarOpen(false)
                                    }
                                    className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
                              >
                                    <X className="size-5" />
                              </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto px-3 py-4">
                              <div className="space-y-6">
                                    {adminNavGroups.map((group) => (
                                          <div key={group.label}>
                                                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                                                      {group.label}
                                                </p>

                                                <div className="space-y-1">
                                                      {group.items.map((item) => {
                                                            const Icon = item.icon;

                                                            const active =
                                                                  isNavItemActive(
                                                                        location.pathname,
                                                                        item,
                                                                  );

                                                            return (
                                                                  <NavLink
                                                                        key={item.to}
                                                                        to={item.to}
                                                                        onClick={handleNavigation}
                                                                        className={cn(
                                                                              "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                                                              active
                                                                                    ? "bg-primary/10 text-primary"
                                                                                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                                                        )}
                                                                  >
                                                                        {active && (
                                                                              <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-primary" />
                                                                        )}

                                                                        <Icon className="size-4.5 shrink-0" />

                                                                        <span className="flex-1">
                                                                              {item.label}
                                                                        </span>

                                                                        <ChevronRight
                                                                              className={cn(
                                                                                    "size-4 shrink-0 transition-all",
                                                                                    active
                                                                                          ? "opacity-100"
                                                                                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                                                                              )}
                                                                        />
                                                                  </NavLink>
                                                            );
                                                      })}
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </nav>

                        <div className="border-t p-3">
                              <NavLink
                                    to={ROUTES.HOME}
                                    target="_blank"
                                    className="mb-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              >
                                    <ExternalLink className="size-4.5" />

                                    <span className="flex-1">
                                          View Store
                                    </span>
                              </NavLink>

                              <div className="relative">
                                    {isProfileMenuOpen && (
                                          <div className="absolute bottom-full left-0 z-50 mb-2 w-full rounded-lg border bg-popover p-1 text-popover-foreground shadow-md">
                                                <button
                                                      type="button"
                                                      onClick={handleLogout}
                                                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                >
                                                      <LogOut className="size-4" />
                                                      Logout
                                                </button>
                                          </div>
                                    )}

                                    <button
                                          type="button"
                                          onClick={() =>
                                                setIsProfileMenuOpen(
                                                      (prev) => !prev,
                                                )
                                          }
                                          className={cn(
                                                "flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted",
                                                isProfileMenuOpen &&
                                                      "bg-muted",
                                          )}
                                    >
                                          <Avatar className="size-9 border">
                                                <AvatarImage
                                                      src={avatarUrl}
                                                      alt={displayName}
                                                />

                                                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                                                      {fallback}
                                                </AvatarFallback>
                                          </Avatar>

                                          <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">
                                                      {displayName}
                                                </p>

                                                {displayEmail && (
                                                      <p className="truncate text-xs text-muted-foreground">
                                                            {displayEmail}
                                                      </p>
                                                )}
                                          </div>

                                          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
                                    </button>
                              </div>
                        </div>
                  </aside>

                  <div className="min-h-screen lg:pl-65">
                        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
                              <div className="container mx-auto flex w-full items-center justify-between gap-4 px-4 sm:px-6">
                                    <div className="flex min-w-0 items-center gap-3">
                                          <button
                                                type="button"
                                                aria-label="Open sidebar"
                                                onClick={() =>
                                                      setIsSidebarOpen(true)
                                                }
                                                className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
                                          >
                                                <Menu className="size-5" />
                                          </button>

                                          <div className="min-w-0">
                                                <h1 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
                                                      {pageTitle}
                                                </h1>

                                                <p className="hidden text-xs text-muted-foreground sm:block">
                                                      Manage your e-commerce store
                                                </p>
                                          </div>
                                    </div>

                                    <NavLink
                                          to={ROUTES.HOME}
                                          target="_blank"
                                          className="hidden items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:flex"
                                    >
                                          <ExternalLink className="size-4" />
                                          View Store
                                    </NavLink>
                              </div>
                        </header>

                        <main className="container mx-auto min-w-0 px-4 py-6 sm:px-6 lg:py-8">
                              <Outlet />
                        </main>
                  </div>
            </div>
      );
};

export default AdminLayout;