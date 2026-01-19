import { gql } from "@apollo/client";

export const GET_POKEMON_BY_NAME = gql`
    query GetPokemon($name: String!) {
        pokemon(name: $name) {
            id
            number
            name
            image
            types
            attacks {
                fast {
                    name
                    type
                    damage
                }
                special {
                    name
                    type
                    damage
                }
            }
            evolutions {
                id
                number
                name
                image
                types
            }
        }
    }
`;

export const GET_POKEMONS = gql`
    query GetPokemons($first: Int!) {
        pokemons(first: $first) {
            id
            name
            number
        }
    }
`;