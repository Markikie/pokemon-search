"use client";

import { memo } from "react";
import Image from "next/image";
import { Pokemon } from "@/types/pokemon";
import PokemonAttacks from "@/components/pokemon/PokemonAttacks";
import PokemonEvolutions from "@/components/pokemon/PokemonEvolutions";

interface PokemonCardProps {
    pokemon: Pokemon;
}

function PokemonCardContent({ pokemon }: PokemonCardProps) {
    
    let imageUrl: string | undefined;
    
    if (!pokemon.image) {
        imageUrl = undefined;
    } else if (Array.isArray(pokemon.image)) {
        imageUrl = pokemon.image.length > 0 ? pokemon.image[0] : undefined;
    } else if (typeof pokemon.image === 'string') {
        imageUrl = pokemon.image;
    }
    
    // Validate URL
    const isValidUrl = (url: string): boolean => {
        if (!url || typeof url !== 'string') return false;
        const trimmed = url.trim();
        if (trimmed.length === 0) return false;
        return trimmed.startsWith('http://') || 
               trimmed.startsWith('https://') || 
               trimmed.startsWith('/');
    };
    
    const hasValidImage = imageUrl && isValidUrl(imageUrl);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <div className="relative w-48 h-48 shrink-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg">
                    {hasValidImage ? (
                        <Image
                            src={imageUrl as string}
                            alt={pokemon.name}
                            fill
                            className="object-contain"
                            priority
                        />
                    ) : (
                        <span className="text-gray-400 dark:text-gray-500 text-sm">
                            No Image
                        </span>
                    )}
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
                        {pokemon.name}
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                        #{pokemon.number}
                    </p>
                    {pokemon.types && pokemon.types.length > 0 && (
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            {pokemon.types.map((type) => (
                                <span
                                    key={type}
                                    className="px-4 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold"
                                >
                                    {type}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Attacks */}
            {pokemon.attacks && (
                <div className="mb-6">
                    <PokemonAttacks attacks={pokemon.attacks} />
                </div>
            )}

            {/* Evolutions */}
            {pokemon.evolutions && pokemon.evolutions.length > 0 && (
                <div>
                    <PokemonEvolutions evolutions={pokemon.evolutions} />
                </div>
            )}
        </div>
    );
}


export default memo(PokemonCardContent);