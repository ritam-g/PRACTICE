import llm from "../config/llm.js"

export const mathNode = (state) => {
    const result = llm.invoke({
        message: `Solve this math question step by step:\n\n${state.question}`
    }
    )

    return {
        answer: result.text
    }
}