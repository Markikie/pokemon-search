export interface PokemonAttack {
    name: string;
    type: string;
    damage: number;
}

export interface PokemonAttacks {
    fast: PokemonAttack[];
    special: PokemonAttack[];
}

export interface PokemonEvolution {
    id: string;
    number: string;
    name: string;
    image: string;
    types?: string[];
}

export interface Pokemon {
    id: string;
    number: string;
    name: string;
    image: string[];
    types: string[];
    attacks?: PokemonAttacks;
    evolutions?: PokemonEvolution[];
}
