const express = require('express');
const router = express.Router();
const PipelineController = require('../controllers/pipelineController');
const { authenticate } = require('../middleware/auth');

// Scenario A: Filter Pipeline Management

// Create custom pipeline
router.post('/', authenticate, PipelineController.createPipeline);

// List pipelines
router.get('/', authenticate, PipelineController.listPipelines);

// Get pipeline details
router.get('/:pipelineId', authenticate, PipelineController.getPipeline);

// Update pipeline
router.put('/:pipelineId', authenticate, PipelineController.updatePipeline);

// Delete pipeline
router.delete('/:pipelineId', authenticate, PipelineController.deletePipeline);

// Preview pipeline on sample image
router.post('/:pipelineId/preview', authenticate, PipelineController.previewPipeline);

module.exports = router;
