export async function commandMap(state, ...args) {
    let i = 0;
    let nextMap = Number(state.nextLocationURL);
    while (i < 20) {
        const location = await state.pokeAPI.fetchLocations(state.nextLocationURL);
        if (location.name !== undefined) {
            console.log(location.name);
            state.prevLocationsURL = state.nextLocationURL;
            i++;
        }
        nextMap++;
        state.nextLocationURL = `${nextMap}`;
    }
}
