import { type State } from "./state.js";

export async function commandCatch(state: State,  ...args: string[]): Promise<void> {
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    const pokemon = await state.pokeAPI.catchPokemon(args[0]);
    if (pokemon.base_experience < Math.random() * 1000) {
        console.log(`${pokemon.name} has been caught`);
        state.pokemon[args[0]] = { 
            name: args[0],
            height: pokemon.height,
            weight: pokemon.weight,
            stats: [
                {
                    base_stat: pokemon.stats[0].base_stat,
                    stat: { name: pokemon.stats[0].stat.name},
                },
                {
                    base_stat: pokemon.stats[1].base_stat,
                    stat: { name: pokemon.stats[1].stat.name},
                },
                {
                    base_stat: pokemon.stats[2].base_stat,
                    stat: { name: pokemon.stats[2].stat.name},
                },
                {
                    base_stat: pokemon.stats[3].base_stat,
                    stat: { name: pokemon.stats[3].stat.name},
                },
                {
                    base_stat: pokemon.stats[4].base_stat,
                    stat: { name: pokemon.stats[4].stat.name},
                },
                {
                    base_stat: pokemon.stats[5].base_stat,
                    stat: { name: pokemon.stats[5].stat.name},
                },
            ],
            types: [
                {type: {name: pokemon.types[0].type.name}},
            ],
            base_experience: pokemon.base_experience,
        }
    }
    else {
        console.log(`${args[0]} escaped`);
    }
}