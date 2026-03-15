const ai = require('../config/google-genai');
const { LLM_MODEL } = require('../config/constants');

/**
 * Generates content using the LLM
 * @param {string} prompt - The prompt to send to the LLM
 * @returns {Promise<string>} Generated response text
 */
async function generateResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: LLM_MODEL,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    throw new Error(`Failed to generate LLM response: ${error.message}`);
  }
}

module.exports = {
  generateResponse,
};