// src/hooks/useWishlist.ts

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { useAuth } from "@/context/AuthContext";

/*──1. Queries & Mutations Setup──────────────────────*/

export const useWishlist = () => {
    const { convexUser } = useAuth();

    const [isLoading, setIsLoading] =
        useState(false);

    const [isEmpty, setIsEmpty] =
        useState(false);

    const wishlistItems = useQuery(
        api.wishlist.queries.getWishlistByUserId,
        convexUser?._id
            ? {
                userId: convexUser._id,
            }
            : "skip"
    );

    const addToWishlistMutation = useMutation(
        api.wishlist.mutations.addToWishlist
    );

    const removeFromWishlistMutation = useMutation(
        api.wishlist.mutations.removeFromWishlist
    );

    const clearWishlistMutation = useMutation(
        api.wishlist.mutations.clearWishlist
    );

    const toggleWishlistItemMutation = useMutation(
        api.wishlist.mutations.toggleWishlistItem
    );

    /*──2. Initial Wishlist Loading───────────────────*/

    useEffect(() => {
        if (!convexUser?._id) {
            setIsLoading(false);
            setIsEmpty(false);
            return;
        }

        if (wishlistItems === undefined) {
            setIsLoading(true);
            return;
        }

        setIsLoading(false);
        setIsEmpty(wishlistItems.length === 0);
    }, [
        convexUser?._id,
        wishlistItems,
    ]);

    /*──3. Helper─────────────────────────────────────*/

    const executeAction = async <T,>(
        action: () => Promise<T>
    ): Promise<T> => {
        setIsLoading(true);

        try {
            return await action();
        } finally {
            setIsLoading(false);
        }
    };

    /*──4. Action Functions───────────────────────────*/

    const addItemToWishlist = async (
        productId: Id<"products">
    ) => {
        if (!convexUser?._id) {
            throw new Error("User is required");
        }

        return executeAction(() =>
            addToWishlistMutation({
                userId: convexUser._id,
                productId,
            })
        );
    };

    const removeItemFromWishlist = async (
        wishlistId: Id<"wishlist">
    ) => {
        return executeAction(() =>
            removeFromWishlistMutation({
                wishlistId,
            })
        );
    };

    const clearWishlist = async () => {
        if (!convexUser?._id) {
            throw new Error("User is required");
        }

        return executeAction(() =>
            clearWishlistMutation({
                userId: convexUser._id,
            })
        );
    };

    const toggleWishlistItem = async (
        productId: Id<"products">
    ) => {
        if (!convexUser?._id) {
            throw new Error("User is required");
        }

        return executeAction(() =>
            toggleWishlistItemMutation({
                userId: convexUser._id,
                productId,
            })
        );
    };

    /*──5. Computed Values────────────────────────────*/

    const wishlistCount =
        wishlistItems?.length ?? 0;

    const isProductWishlisted = (
        productId: Id<"products">
    ) => {
        return wishlistItems?.some(
            (item) => item.productId === productId
        ) ?? false;
    };

    /*──6. Return Object──────────────────────────────*/

    return {
        wishlistItems: wishlistItems ?? [],

        wishlistCount,

        isLoading,

        isEmpty,

        addItemToWishlist,

        removeItemFromWishlist,

        clearWishlist,

        toggleWishlistItem,

        isProductWishlisted,
    };
};
