import { type State } from "./state.js";

export async function commandMap(state: State,  ...args: string[]): Promise<void> {
    let i = 0;
    let nextMap: number = Number(state.nextLocationURL);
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