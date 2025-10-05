
import { CLICommand } from "./state.js";
import { type State } from "./state.js";

export async function commandHelp(state: State,  ...args: string[]): Promise<void> {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    const availableCommands = state.commands;
    for (const command in availableCommands) {
        console.log(`${availableCommands[command].name}: ${availableCommands[command].description}`);
    }
}