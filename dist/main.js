// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./state.js";
function main() {
    try {
        startREPL(initState());
    }
    catch (err) {
        throw new Error(`${err}`);
    }
}
main();
