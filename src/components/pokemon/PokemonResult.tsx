"use client";

import { Suspense } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_POKEMON_BY_NAME } from "@/graphql/quries";
import { Pokemon } from "@/types/pokemon";
import PokemonCard from "./PokemonCard";
import PokemonNotFound from "./PokemonNotFound";
import { usePokemonSearch } from "@/hooks/usePokemonSearch";

function PokemonResultContent() {
    const { searchQuery } = usePokemonSearch();
    
    const { data, loading, error } = useQuery<{ pokemon: Pokemon | null }>(
        GET_POKEMON_BY_NAME,
        {
            variables: { name: searchQuery },
            skip: !searchQuery.trim(), // ไม่ query ถ้าไม่มี searchQuery
            errorPolicy: "all",
        }
    );

    if (!searchQuery.trim()) {
        return (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Enter a Pokémon name to search
            </div>
        );
    }

    if (loading) {
        return (
            <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500">Error: {error.message}</p>
            </div>
        );
    }

    if (!data?.pokemon) {
        return <PokemonNotFound searchQuery={searchQuery} />;
    }

    return <PokemonCard pokemon={data.pokemon} />;
}

export default function PokemonResult() {
    return (
        <Suspense
            fallback={
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
            }
        >
            <PokemonResultContent />
        </Suspense>
    );
}