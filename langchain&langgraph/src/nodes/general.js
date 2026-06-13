import llm from "../config/llm.js";

export const generalNode = async (state) => {
    const result = await llm.invoke(`Answer clearly:\n\n${state.question}`);

    return {
        answer: result.content
    };
};
