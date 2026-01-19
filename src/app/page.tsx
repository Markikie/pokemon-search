import { Suspense } from "react";
import { SearchInput } from "@/components/index";
import { PokemonResult } from "@/components/index";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Pokémon Search
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Search for your favorite Pokémon
                    </p>
                </header>

                {/* Search Input */}
                <div className="mb-8">
                    <SearchInput />
                </div>

                {/* Results */}
                <Suspense
                    fallback={
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                        </div>
                    }
                >
                    <PokemonResult />
                </Suspense>
            </div>
        </div>
    );
}