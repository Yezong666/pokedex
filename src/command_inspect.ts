import { type State } from "./state.js";

export async function commandInspect(state: State,  ...args: string[]): Promise<void> {
    if (args[0] in state.pokemon) {
        const pokemon = args[0]
        console.log(
            `Name: ${state.pokemon[pokemon].name}
Height: ${state.pokemon[pokemon].height}
Weight: ${state.pokemon[pokemon].weight}
Stats:
  -${state.pokemon[pokemon].stats[0].stat.name}: ${state.pokemon[pokemon].stats[0].base_stat}
  -${state.pokemon[pokemon].stats[1].stat.name}: ${state.pokemon[pokemon].stats[1].base_stat}
  -${state.pokemon[pokemon].stats[2].stat.name}: ${state.pokemon[pokemon].stats[2].base_stat}
  -${state.pokemon[pokemon].stats[3].stat.name}: ${state.pokemon[pokemon].stats[3].base_stat}
  -${state.pokemon[pokemon].stats[4].stat.name}: ${state.pokemon[pokemon].stats[4].base_stat}
  -${state.pokemon[pokemon].stats[5].stat.name}: ${state.pokemon[pokemon].stats[5].base_stat}
Types:
  -${state.pokemon[pokemon].types[0].type.name}`
        )
    }
    else {
        console.log("you have not caught that pokemon");
    }
}