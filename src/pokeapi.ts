import { Cache } from "./pokecache.js";
import { type Pokemon } from "./state.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  Cache = new Cache(10);
  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (pageURL === undefined) {
        pageURL = "1";
    }
    if (!(pageURL in this.Cache)) {
        try {
            const res = await fetch(`${PokeAPI.baseURL}/location/${pageURL}`, {
                method: "GET",
                mode: "cors",
            });
            if (res.status === 404) {
                return {name: undefined};
            }
            this.Cache.add(pageURL, {createdAt: Date.now(), val: res.json});
            return res.json();
        } catch (err) {
            console.log("Page not found");
            throw new Error("Page not found");
        }
    }
    else {
        return this.Cache.get(pageURL)?.val;
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    if (!(locationName in this.Cache)){
        const res = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`, {
            method: "GET",
            mode: "cors",
        });
        this.Cache.add(locationName, {createdAt: Date.now(), val: res.json});
        return res.json();
    }
    else {
        return this.Cache.get(locationName)?.val;
    }
    
  }

    async catchPokemon(pokemon: string): Promise<Pokemon> {
        const res = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemon}`, {
        method: "GET",
        mode: "cors",
        });
        return res.json()
    }
}

    

export type ShallowLocations = {
   name: string | undefined;
};

export type Location = {
   pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
    }[];
};
