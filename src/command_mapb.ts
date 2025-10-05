import { type State } from "./state.js";

export async function commandMapb(state: State,  ...args: string[]): Promise<void> {
    let prevMap: number = Number(state.prevLocationsURL );
    if (prevMap >= 20){
        let i = 0;
        state.prevLocationsURL = `${prevMap-20}`
        state.nextLocationURL = `${prevMap-19}`
        let nextMap = prevMap - 19;
        while (i < 20) {
        const location = await state.pokeAPI.fetchLocations(state.nextLocationURL);
        console.log(location.name);
        state.prevLocationsURL = state.nextLocationURL;
        nextMap++;
        state.nextLocationURL = `${nextMap}`;
        i++;
    }
    } else {
        console.log("you're on the first page");
    }
}