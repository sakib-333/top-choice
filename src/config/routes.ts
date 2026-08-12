export const ROUTES = {
    /*──1. Public────────────────────────────────*/
    HOME                : "/",
    ABOUT               : "/about",
    CONTACT             : "/contact",
    PRODUCT_DETAILS     : "/products/:productId",

    /*──2. Authentication────────────────────────*/
    SIGN_IN             : "/signin",
    SIGN_UP             : "/signup",

    /*──3. Admin─────────────────────────────────*/
    ADMIN               : "/admin",

    // Dashboard
    ADMIN_DASHBOARD     : "/admin",

    // Products
    ADMIN_PRODUCTS      : "/admin/products",
    ADMIN_ADD_PRODUCT   : "/admin/products/new",
    ADMIN_EDIT_PRODUCT  : "/admin/products/:productId/edit",

    // Categories
    ADMIN_CATEGORIES    : "/admin/categories",
    ADMIN_ADD_CATEGORY  : "/admin/categories/new",
    ADMIN_EDIT_CATEGORY : "/admin/categories/:categoryId/edit",

    // Orders
    ADMIN_ORDERS        : "/admin/orders",
    ADMIN_ORDER_DETAILS : "/admin/orders/:orderId",

    // Users
    ADMIN_USERS         : "/admin/users",
    ADMIN_USER_DETAILS  : "/admin/users/:userId",

    // Reviews
    ADMIN_REVIEWS       : "/admin/reviews",

    // Coupons
    // ADMIN_COUPONS       : "/admin/coupons",

    // Reports & Analytics
    ADMIN_ANALYTICS     : "/admin/analytics",

    // Settings
    ADMIN_SETTINGS      : "/admin/settings",

    /*──4. General User──────────────────────────*/
    USER                : "/user",
    PROFILE             : "/user/profile",
    EDIT_PROFILE        : "/user/profile/edit",
    MY_CART             : "/user/my-cart",
    MY_ORDERS           : "/user/my-orders",
    WISHLIST            : "/user/wishlist",
    SETTINGS            : "/user/settings",
} as const;