export const ROUTES = {
    /*──1. Public────────────────────────────────*/
    HOME            : "/",
    ABOUT           : "/about",
    CONTACT         : "/contact",
    PRODUCT_DETAILS : '/products/:productId',

    /*──2. Authentication────────────────────────*/
    SIGN_IN         : "/signin",
    SIGN_UP         : "/signup",

    /*──3. Admin─────────────────────────────────*/
    ADMIN           : "/admin",
    ADMIN_PRODUCTS  : "/admin/products",
    ADMIN_USERS     : "/admin/users",

    /*──4. General User Routes─────────────────────────*/
    USER            : "/user",
    PROFILE         : "/user/profile",
    MY_ORDERS       : "/user/my-orders",
    WISHLIST        : "/user/wishlist",
    SETTINGS        : "/user/settings",
} as const;