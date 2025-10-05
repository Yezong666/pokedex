import { type State } from "./state.js";

export async function commandPokedex(state: State,  ...args: string[]): Promise<void> {
    for (const pokemon in state.pokemon) {
        console.log("Your pokedex: ");
        console.log(`-${state.pokemon[pokemon].name}`);
    }
}