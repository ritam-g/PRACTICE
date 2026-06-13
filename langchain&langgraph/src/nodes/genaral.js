import llm from "../config/llm";

export const genaralNode = (state) => {
    const result = llm.invoke({
        message: `Answer clearly:\n\n${state.question.toString()}`
    })

    return {
        answer: result.text
    }


}