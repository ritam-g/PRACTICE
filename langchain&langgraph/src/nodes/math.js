import llm from "../config/llm.js";

export const mathNode = async (state) => {
    const result = await llm.invoke(`Solve this math question step by step:\n\n${state.question}`);

    return {
        answer: result.content
    };
};