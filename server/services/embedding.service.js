const ai = require('../config/google-genai');
const { EMBEDDING_MODEL, EMBEDDING_DIMENSION } = require('../config/constants');

/**
 * Generates embeddings for the given contents
 * @param {string[]} contents - Array of text contents to embed
 * @returns {Promise<Array>} Array of embedding objects
 */
async function generateEmbeddings(contents) {
  try {
    const response = await ai.models.embedContent({
      model: EMBEDDING_MODEL,
      contents: contents,
      outputDimensionality: EMBEDDING_DIMENSION,
    });
    return response.embeddings;
  } catch (error) {
    throw new Error(`Failed to generate embeddings: ${error.message}`);
  }
}

/**
 * Generates a single embedding for user input
 * @param {string} userInput - The user's query text
 * @returns {Promise<Array<number>>} The embedding vector
 */
async function generateQueryEmbedding(userInput) {
  const embeddings = await generateEmbeddings([userInput]);
  return embeddings[0]?.values;
}

module.exports = {
  generateEmbeddings,
  generateQueryEmbedding,
};