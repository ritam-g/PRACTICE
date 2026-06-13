export const classifierNode = (state) => {
    const question = state.question.toString()

    const hasMath =
        /[0-9]/.test(question) ||
        question.includes("+") ||
        question.includes("-") ||
        question.includes("*") ||
        question.includes("/") ||
        question.includes("calculate");

    return {
        question: hasMath ? "Math" : "general"
    }
}