export const classifierNode = (state) => {
    const question = state.question || "";

    const hasMath =
        /[0-9]/.test(question) ||
        question.includes("+") ||
        question.includes("-") ||
        question.includes("*") ||
        question.includes("/") ||
        question.includes("calculate");

    return {
        category: hasMath ? "math" : "general"
    };
};