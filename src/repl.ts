import { createInterface } from "node:readline";
import { ProcessEnvOptions } from "node:child_process";
import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
    let i = 0;
    let cleanString = ""
    while (i < input.length) {
        if (input[i] === " " && input[i+1] === " ") {
            i++;
            continue;
        }
        cleanString += input[i];
        i++;
    }
    return cleanString.trim().toLowerCase().split(" ");
}

export async function startREPL(state: State) {
    state.interface.prompt();
    state.interface.on("line", (line) => {
        const input = cleanInput(line);
        const availableCommands = state.commands;
        if (input.length > 0){
            if (input[0] in availableCommands) {
                availableCommands[input[0]].callback(state, input[1]);
            }
            else {
                console.log("Unknown command");
            }
        }
    });
}



//const { createInterface } = import ('node:readline');
