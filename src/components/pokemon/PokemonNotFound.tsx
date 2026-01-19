"use client";

import { memo } from "react";

interface PokemonNotFoundProps {
    searchQuery: string;
}

function PokemonNotFound({ searchQuery }: PokemonNotFoundProps) {
    return (
        <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Pokémon Not Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
                No Pokémon found with the name &quot;{searchQuery}&quot;
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Try searching for Pikachu, Charizard, or Bulbasaur
            </p>
        </div>
    );
}

export default memo(PokemonNotFound);