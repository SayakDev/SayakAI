/**
 * Splits large text into smaller chunks for embedding
 * @param {string} text - The text to chunk
 * @param {number} chunkSize - Maximum characters per chunk (default: 1000)
 * @returns {string[]} Array of text chunks
 */
function createChunks(text, chunkSize = 1000) {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = start + chunkSize;

    // Try to break at sentence boundaries
    if (end < text.length) {
      const lastPeriod = text.lastIndexOf('.', end);
      const lastNewline = text.lastIndexOf('\n', end);

      if (lastPeriod > start && lastPeriod > lastNewline) {
        end = lastPeriod + 1;
      } else if (lastNewline > start) {
        end = lastNewline + 1;
      }
    }

    chunks.push(text.slice(start, end).trim());
    start = end;
  }

  return chunks.filter(chunk => chunk.length > 0);
}

module.exports = {
  createChunks,
};