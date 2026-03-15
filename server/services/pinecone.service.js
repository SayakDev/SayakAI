const pc = require('../config/pinecone');
const { PINECONE_INDEX_NAME, PINECONE_NAMESPACE, EMBEDDING_DIMENSION } = require('../config/constants');

/**
 * Gets the Pinecone index instance
 * @returns {Object} Pinecone index
 */
function getIndex() {
  return pc.index(PINECONE_INDEX_NAME);
}

/**
 * Gets the namespace within the index
 * @returns {Object} Pinecone namespace
 */
function getNamespace() {
  return getIndex().namespace(PINECONE_NAMESPACE);
}

/**
 * Upserts records to Pinecone
 * @param {Array} records - Array of records to upsert
 * @returns {Promise<void>}
 */
async function upsertRecords(records) {
  try {
    await getNamespace().upsert({ records });
  } catch (error) {
    throw new Error(`Failed to upsert records to Pinecone: ${error.message}`);
  }
}

/**
 * Queries Pinecone for similar vectors
 * @param {Array<number>} vector - Query vector
 * @param {number} topK - Number of results to return (default: 3)
 * @returns {Promise<Object>} Query response
 */
async function querySimilar(vector, topK = 3) {
  try {
    const queryResponse = await getNamespace().query({
      vector: vector,
      topK: topK,
      includeValues: false,
      includeMetadata: true,
    });
    return queryResponse;
  } catch (error) {
    throw new Error(`Failed to query Pinecone: ${error.message}`);
  }
}

/**
 * Extracts context text from query matches
 * @param {Array} matches - Query matches
 * @returns {string} Combined context text
 */
function extractContext(matches) {
  return matches
    .map(match => match.metadata?.text)
    .filter(text => text)
    .join('\n\n');
}

module.exports = {
  upsertRecords,
  querySimilar,
  extractContext,
};