export async function commandExplore(state, ...args) {
    const res = await state.pokeAPI.fetchLocation(args[0]);
    let i = 0;
    console.log("Found Pokemon:");
    while (i < res.pokemon_encounters.length) {
        console.log(` - ${res.pokemon_encounters[i].pokemon.name}`);
        i++;
    }
}
