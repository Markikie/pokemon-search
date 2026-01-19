"use client";
import {
    useState,
    useEffect,
    useTransition
} from "react"
import { usePokemonSearch } from "@/hooks/usePokemonSearch";

export const SearchInput = () => {
    const { searchQuery, updateSearch } = usePokemonSearch();
    const [inputValue, setInputValue] = useState(searchQuery);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        setInputValue(searchQuery);
    }, [searchQuery]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        startTransition(() => {
            updateSearch(inputValue);
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="relative">
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleChange}
                    placeholder="Search for a Pokemon"
                    className="w-full px-4 py-3 pr-12 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"                    disabled={isPending}
                />
                <button
                type="submit"
                disabled={isPending}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {isPending ? "Searching..." : "Search"}
            </button>
            </div>
           
        </form>
    );
};