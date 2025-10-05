import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>
};

export type Stat = {
    base_stat: number;
    stat: { name: string; };
}

export type Pokemon = {
    name: string;
    height: number;
    weight: number;
    stats: [
        Stat,
        Stat,
        Stat,
        Stat,
        Stat,
        Stat,
    ]
    types: [
        {type: {name: string};},
    ];
    base_experience: number;
}

export type State = {
    interface: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationURL: string;
    prevLocationsURL: string;
    pokemon: Record<string, Pokemon>;
};

export function initState():State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "",
    })
    const list_commands = {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the next 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 locations",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Explore a location",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Throw a pokeball to a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect an owned pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Show all captured pokemons",
            callback: commandPokedex,
        }
        // more commands to add here later
    }
    const pokedex: Record<string, Pokemon> = {}
    return {interface: rl, commands: list_commands, pokeAPI: new PokeAPI, nextLocationURL: "1", prevLocationsURL: "", pokemon: pokedex};
}