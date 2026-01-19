"use client";

import { memo } from "react";
import { PokemonAttacks as PokemonAttacksType } from "@/types/pokemon";

interface PokemonAttacksProps {
    attacks: PokemonAttacksType;
}

function PokemonAttacks({ attacks }: PokemonAttacksProps) {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Attacks
            </h2>
            
            {/* Fast Attacks */}
            {attacks.fast && attacks.fast.length > 0 && (
                <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        Fast Attacks
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {attacks.fast.map((attack, index) => (
                            <div
                                key={`${attack.name}-${index}`}
                                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {attack.name}
                                    </span>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {attack.damage} DMG
                                    </span>
                                </div>
                                <span className="text-sm text-blue-600 dark:text-blue-400">
                                    {attack.type}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Special Attacks */}
            {attacks.special && attacks.special.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        Special Attacks
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {attacks.special.map((attack, index) => (
                            <div
                                key={`${attack.name}-${index}`}
                                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {attack.name}
                                    </span>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {attack.damage} DMG
                                    </span>
                                </div>
                                <span className="text-sm text-blue-600 dark:text-blue-400">
                                    {attack.type}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default memo(PokemonAttacks);