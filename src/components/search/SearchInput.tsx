"use client";
import {
    useState,
    useEffect,
    useTransition,
    useRef,
    useMemo
} from "react"
import { usePokemonSearch } from "@/hooks/usePokemonSearch";
import { useQuery } from "@apollo/client/react";
import { GET_POKEMONS } from "@/graphql/quries";

interface PokemonSuggestion {
    id: string;
    name: string;
    number: string;
}

export const SearchInput = () => {
    const { searchQuery, updateSearch } = usePokemonSearch();
    const [inputValue, setInputValue] = useState(searchQuery);
    const [isPending, startTransition] = useTransition();
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const suggestionsRef = useRef<HTMLDivElement>(null);

    // ดึงรายชื่อ Pokemon ทั้งหมด (151 ตัวแรก)
    const { data: pokemonsData } = useQuery<{ pokemons: PokemonSuggestion[] }>(
        GET_POKEMONS,
        {
            variables: { first: 151 },
            errorPolicy: "all",
        }
    );

    useEffect(() => {
        setInputValue(searchQuery);
    }, [searchQuery]);

    // กรอง Pokemon ตาม inputValue
    const suggestions = useMemo(() => {
        if (!pokemonsData?.pokemons || !inputValue.trim()) return [];
        return pokemonsData.pokemons
            .filter(pokemon =>
                pokemon.name.toLowerCase().includes(inputValue.toLowerCase().trim())
            )
            .slice(0, 10);
    }, [pokemonsData?.pokemons, inputValue]);

    // ซ่อน suggestions เมื่อคลิกข้างนอก
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                suggestionsRef.current &&
                !suggestionsRef.current.contains(event.target as Node) &&
                inputRef.current &&
                !inputRef.current.contains(event.target as Node)
            ) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setShowSuggestions(false);
        startTransition(() => {
            updateSearch(inputValue);
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);
        const hasSuggestions = value.trim().length > 0 && suggestions.length > 0;
        setShowSuggestions(hasSuggestions);
        setSelectedIndex(-1);
    };

    const handleSuggestionClick = (name: string) => {
        setInputValue(name);
        setShowSuggestions(false);
        startTransition(() => {
            updateSearch(name);
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!showSuggestions || suggestions.length === 0) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex(prev => 
                prev < suggestions.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        } else if (e.key === "Enter" && selectedIndex >= 0) {
            e.preventDefault();
            handleSuggestionClick(suggestions[selectedIndex].name);
        } else if (e.key === "Escape") {
            setShowSuggestions(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (inputValue.trim().length > 0 && pokemonsData?.pokemons && suggestions.length > 0) {
                            setShowSuggestions(true);
                        }
                    }}
                    placeholder="Search for a Pokemon"
                    className="w-full px-4 py-3 pr-12 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    disabled={isPending}
                />
                <button
                    type="submit"
                    disabled={isPending}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isPending ? "Searching..." : "Search"}
                </button>
                
                {showSuggestions && suggestions.length > 0 && (
                    <div
                        ref={suggestionsRef}
                        className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                    >
                        {suggestions.map((pokemon, index) => (
                            <button
                                key={pokemon.id}
                                type="button"
                                onClick={() => handleSuggestionClick(pokemon.name)}
                                className={`w-full text-left px-4 py-2 hover:bg-blue-100 dark:hover:bg-gray-700 transition-colors ${
                                    index === selectedIndex
                                        ? "bg-blue-100 dark:bg-gray-700"
                                        : ""
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500 dark:text-gray-400 text-sm">
                                        #{pokemon.number}
                                    </span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {pokemon.name}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </form>
    );
};