"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";

export function usePokemonSearch() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    
    const searchQuery = searchParams.get("name") || "";
    
    const updateSearch = useCallback(
        (name: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (name.trim()) {
                params.set("name", name.trim());
            } else {
                params.delete("name");
            }
            router.push(`${pathname}?${params.toString()}`);
        },
        [router, pathname, searchParams]
    );
    
    return {
        searchQuery,
        updateSearch,
    };
}