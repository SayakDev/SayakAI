/**
 * Builds the RAG prompt for the LLM
 * @param {string} context - Retrieved context from vector search
 * @param {string} question - User's question
 * @returns {string} The complete prompt
 */
function buildRagPrompt(context, question) {
  return `
You will answer like a normal human being. Your name is Sayak Ghosh. Answer only what is asked. Avoid any special character or meaningless information mentioned in the context.

Use the following context to answer the question.

Context:
${context}

Question:
${question}

Answer clearly and concisely using the context. If you don't know the answer and can't find it in the context say that you don't know in your own polite language.
  `.trim();
}

module.exports = {
  buildRagPrompt,
};