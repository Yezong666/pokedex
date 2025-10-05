export function commandExit() {
    console.log("Closing the Pokedex... Goodbye!");
    process.exit(0);
}
export function commandHelp() {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n\n");
    const availableCommands = getCommands();
    for (const command in availableCommands) {
        console.log(`${availableCommands[command].name}: ${availableCommands[command].description}`);
    }
}
export function getCommands() {
    return {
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
        // more commands to add here later
    };
}
