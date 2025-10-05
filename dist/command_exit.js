export async function commandExit(state, ...args) {
    console.log("Closing the Pokedex... Goodbye!");
    state.interface.close();
    process.exit(0);
}
