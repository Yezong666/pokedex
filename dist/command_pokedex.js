export async function commandPokedex(state, ...args) {
    for (const pokemon in state.pokemon) {
        console.log(`-${state.pokemon[pokemon].name}`);
    }
}
