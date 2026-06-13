import { Annotation, START, END, StateGraph } from "@langchain/langgraph";
import { classifierNode } from "../nodes/classifier.js";
import { generalNode } from "../nodes/general.js";
import { mathNode } from "../nodes/math.js";

const state = Annotation.Root({
    question: Annotation,
    category: Annotation,
    answer: Annotation
});

const graph = new StateGraph(state)
    .addNode("classifier", classifierNode)
    .addNode("generalNode", generalNode)
    .addNode("mathNode", mathNode)
    .addEdge(START, "classifier")
    .addConditionalEdges("classifier",
        (state) => state.category,
        {
            math: "mathNode",
            general: "generalNode"
        }
    )
    .addEdge("generalNode", END)
    .addEdge("mathNode", END);

const app = graph.compile();

export const workflow = async (userInput) => {
    return await app.invoke({ question: userInput });
};