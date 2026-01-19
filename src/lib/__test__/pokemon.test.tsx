import { render, screen } from "@testing-library/react";
import { MockedProvider } from "@apollo/client/testing/react";
import { GET_POKEMON_BY_NAME } from "@/graphql/quries";
import { PokemonResult } from "@/components/index";
import { useSearchParams } from "next/navigation";

// Mock Next.js router hooks
jest.mock("next/navigation", () => ({
    useRouter: () => ({
        push: jest.fn(),
        replace: jest.fn(),
        prefetch: jest.fn(),
    }),
    usePathname: () => "/",
    useSearchParams: jest.fn(),
}));

const mockUseSearchParams = useSearchParams as jest.MockedFunction<typeof useSearchParams>;

// Mock data
const bulbasaurMock = {
    request: {
        query: GET_POKEMON_BY_NAME,
        variables: { name: "Bulbasaur" },
    },
    result: {
        data: {
            pokemon: {
                id: "1",
                number: "001",
                name: "Bulbasaur",
                image: ["https://img.pokemondb.net/artwork/bulbasaur.jpg"],
                types: ["Grass", "Poison"],
                attacks: {
                    fast: [
                        { name: "Tackle", type: "Normal", damage: 12 },
                    ],
                    special: [
                        { name: "Power Whip", type: "Grass", damage: 90 },
                    ],
                },
                evolutions: [],
            },
        },
    },
};

const charmanderMock = {
    request: {
        query: GET_POKEMON_BY_NAME,
        variables: { name: "Charmander" },
    },
    result: {
        data: {
            pokemon: {
                id: "4",
                number: "004",
                name: "Charmander",
                image: ["https://img.pokemondb.net/artwork/charmander.jpg"],
                types: ["Fire"],
                attacks: {
                    fast: [
                        { name: "Ember", type: "Fire", damage: 10 },
                    ],
                    special: [
                        { name: "Flamethrower", type: "Fire", damage: 70 },
                    ],
                },
                evolutions: [],
            },
        },
    },
};

const squirtleMock = {
    request: {
        query: GET_POKEMON_BY_NAME,
        variables: { name: "Squirtle" },
    },
    result: {
        data: {
            pokemon: {
                id: "7",
                number: "007",
                name: "Squirtle",
                image: ["https://img.pokemondb.net/artwork/squirtle.jpg"],
                types: ["Water"],
                attacks: {
                    fast: [
                        { name: "Bubble", type: "Water", damage: 12 },
                    ],
                    special: [
                        { name: "Hydro Pump", type: "Water", damage: 130 },
                    ],
                },
                evolutions: [],
            },
        },
    },
};

describe("Pokemon Type Tests", () => {
    beforeEach(() => {
        // Reset mocks before each test
        jest.clearAllMocks();
    });

    it("should display Bulbasaur with Grass type", async () => {
        mockUseSearchParams.mockReturnValue({
            get: (key: string) => key === "name" ? "Bulbasaur" : null,
            toString: () => "name=Bulbasaur",
        } as ReturnType<typeof useSearchParams>);

        render(
            <MockedProvider mocks={[bulbasaurMock]}>
                <PokemonResult />
            </MockedProvider>
        );

        // Wait for the query to resolve
        expect(await screen.findByText("Bulbasaur")).toBeInTheDocument();
        const grassElements = await screen.findAllByText("Grass");
        expect(grassElements.length).toBeGreaterThan(0);
    });

    it("should display Charmander with Fire type", async () => {
        mockUseSearchParams.mockReturnValue({
            get: (key: string) => key === "name" ? "Charmander" : null,
            toString: () => "name=Charmander",
        } as ReturnType<typeof useSearchParams>);

        render(
            <MockedProvider mocks={[charmanderMock]}>
                <PokemonResult />
            </MockedProvider>
        );

        expect(await screen.findByText("Charmander")).toBeInTheDocument();
        const fireElements = await screen.findAllByText("Fire");
        expect(fireElements.length).toBeGreaterThan(0);
    });

    it("should display Squirtle with Water type", async () => {
        mockUseSearchParams.mockReturnValue({
            get: (key: string) => key === "name" ? "Squirtle" : null,
            toString: () => "name=Squirtle",
        } as ReturnType<typeof useSearchParams>);

        render(
            <MockedProvider mocks={[squirtleMock]}>
                <PokemonResult />
            </MockedProvider>
        );

        expect(await screen.findByText("Squirtle")).toBeInTheDocument();
        const waterElements = await screen.findAllByText("Water");
        expect(waterElements.length).toBeGreaterThan(0);
    });
});
