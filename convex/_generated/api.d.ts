/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as carts_mutations from "../carts/mutations.js";
import type * as carts_queries from "../carts/queries.js";
import type * as products_mutations from "../products/mutations.js";
import type * as products_queries from "../products/queries.js";
import type * as users_mutations from "../users/mutations.js";
import type * as users_queries from "../users/queries.js";
import type * as wishlist_mutations from "../wishlist/mutations.js";
import type * as wishlist_queries from "../wishlist/queries.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "carts/mutations": typeof carts_mutations;
  "carts/queries": typeof carts_queries;
  "products/mutations": typeof products_mutations;
  "products/queries": typeof products_queries;
  "users/mutations": typeof users_mutations;
  "users/queries": typeof users_queries;
  "wishlist/mutations": typeof wishlist_mutations;
  "wishlist/queries": typeof wishlist_queries;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
