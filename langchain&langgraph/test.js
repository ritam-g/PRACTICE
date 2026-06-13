import { workflow } from "./src/graph/workflow.js";

async function main() {
    const result = await workflow("What is Node.js?");

    console.log("\nFINAL RESULT:");
    console.log(result);
}

main();