export async function commandHelp(state, ...args) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    const availableCommands = state.commands;
    for (const command in availableCommands) {
        console.log(`${availableCommands[command].name}: ${availableCommands[command].description}`);
    }
}
