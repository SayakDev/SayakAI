const { body, validationResult } = require('express-validator');
const { createChunks } = require('../utils/chunk.helper');
const { generateEmbeddings } = require('../services/embedding.service');
const { upsertRecords } = require('../services/pinecone.service');
const { generateResponse } = require('../services/llm.service');
const { buildRagPrompt } = require('../prompts/rag.prompt');
const { generateQueryEmbedding } = require('../services/embedding.service');
const { querySimilar, extractContext } = require('../services/pinecone.service');
const { PINECONE_INDEX_NAME, PINECONE_NAMESPACE } = require('../config/constants');
const logger = require('../utils/logger');
const initialData = require('../data/initial-data');

// Validation rules
const validateUserInput = [
  body('userInput')
    .isString()
    .withMessage('userInput must be a string')
    .isLength({ min: 1, max: 1000 })
    .withMessage('userInput must be between 1 and 1000 characters')
    .trim()
    .escape(),
];


module.exports.initializeData = async (req, res) => {
  try {
    const textChunks = createChunks(initialData);
    if (textChunks.length === 0) {
      return res.status(400).json({ success: false, message: 'No valid chunks created from text' });
    }

    const embeddings = await generateEmbeddings(textChunks);

    const records = embeddings.map((embedding, idx) => ({
      id: `chunk-${idx}`,
      values: embedding.values,
      metadata: { text: textChunks[idx] },
    }));

    await upsertRecords(records);

    logger.info(`Successfully upserted ${records.length} records to Pinecone`);
    res.status(200).json({ success: true, message: 'Data initialized successfully' });
  } catch (error) {
    logger.error('Error initializing data:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};


module.exports.processQuery = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const userInput = req.body.userInput;

    const queryEmbedding = await generateQueryEmbedding(userInput);

    const queryResponse = await querySimilar(queryEmbedding, 3);

    const context = extractContext(queryResponse.matches);

    const prompt = buildRagPrompt(context, userInput);

    const llmResponse = await generateResponse(prompt);

    logger.info(`Processed query successfully for user input: ${userInput.substring(0, 50)}...`);
    res.status(200).json({
      success: true,
      message: 'Query processed successfully',
      data: llmResponse,
    });
  } catch (error) {
    logger.error('Error processing query:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

