import { Annotation, START, END, StateGraph } from "@langchain/langgraph";
import { classifierNode } from "../nodes/classifier";
import { genaralNode } from "../nodes/genaral";
import { mathNode } from "../nodes/math";


const state = Annotation.Root({
    Question: Annotation,
    Catagorey: Annotation,
    answer: Annotation
})


const graph = new StateGraph(state)
    .addNode("classifier", classifierNode)
    .addNode("genaralNode", genaralNode)
    .addNode("mathNode", mathNode)
    .addEdge(START, "classifier")
    .addConditionalEdges("classifier",
        state => state.Catagorey,
        {
            Math: "mathNode",
            general: "genaralNode"
        }
    )
    .addEdge("genaralNode", END)
    .addEdge("mathNode", END)


export const workflow = async (userInput) => {
    const app = graph.compile();
    return await app.invoke(userInput);
};