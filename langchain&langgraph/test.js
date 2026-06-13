import { workflow } from "./src/graph/workflow";


async function main() {
  const result = await workflow.invoke({
    question: "What is Node.js?",
  });

  console.log("\nFINAL RESULT:");
  console.log(result);
}

main();