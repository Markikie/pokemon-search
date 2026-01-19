"use client";

import { memo, useTransition } from "react";
import Image from "next/image";
import { PokemonEvolution } from "@/types/pokemon";
import { usePokemonSearch } from "@/hooks/usePokemonSearch";

interface PokemonEvolutionsProps {
    evolutions: PokemonEvolution[];
}

function PokemonEvolutions({ evolutions }: PokemonEvolutionsProps) {
    const { updateSearch } = usePokemonSearch();
    const [isPending, startTransition] = useTransition();

    const handleEvolutionClick = (name: string) => {
        startTransition(() => {
            updateSearch(name);
        });
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Evolutions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {evolutions.map((evolution) => (
                    <button
                        key={evolution.id}
                        onClick={() => handleEvolutionClick(evolution.name)}
                        disabled={isPending}
                        className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="relative w-full h-32 mb-2">
                            <Image
                                src={evolution.image}
                                alt={evolution.name}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {evolution.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            #{evolution.number}
                        </p>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default memo(PokemonEvolutions);