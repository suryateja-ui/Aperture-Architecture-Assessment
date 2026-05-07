/**
 * Scenario A: Pipeline Controller
 * Handles filter pipeline endpoints
 */

const Pipeline = require('../models/Pipeline');
const pipelineProcessingService = require('../services/pipelineProcessingService');
const { pipelines } = require('../store');
const { v4: uuidv4 } = require('uuid');

class PipelineController {
  async createPipeline(req, res) {
    try {
      const { name, description, steps } = req.body;
      const userId = req.user.id;

      const validation = pipelineProcessingService.validatePipelineConfig(steps);
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }

      const pipelineId = `pipeline-${uuidv4()}`;
      const pipeline = new Pipeline(pipelineId, userId, name, description);

      steps.forEach((step, index) => {
        pipeline.addStep(step.filterId || step.filterName, step.filterName, step.parameters || {}, index + 1);
      });

      pipelines.set(pipelineId, pipeline);

      res.status(201).json({
        message: 'Pipeline created successfully',
        pipeline: pipeline.toJSON()
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async listPipelines(req, res) {
    try {
      const userId = req.user.id;
      const userPipelines = Array.from(pipelines.values())
        .filter((pipeline) => pipeline.userId === userId)
        .map((pipeline) => pipeline.toJSON());

      res.json({ pipelines: userPipelines });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getPipeline(req, res) {
    try {
      const { pipelineId } = req.params;
      const pipeline = pipelines.get(pipelineId);

      if (!pipeline) {
        return res.status(404).json({ error: 'Pipeline not found' });
      }

      res.json({ pipeline: pipeline.toJSON() });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updatePipeline(req, res) {
    try {
      const { pipelineId } = req.params;
      const { name, description, steps } = req.body;
      const pipeline = pipelines.get(pipelineId);

      if (!pipeline) {
        return res.status(404).json({ error: 'Pipeline not found' });
      }

      const validation = pipelineProcessingService.validatePipelineConfig(steps);
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }

      pipeline.name = name || pipeline.name;
      pipeline.description = description || pipeline.description;
      pipeline.steps = [];
      steps.forEach((step, index) => {
        pipeline.addStep(step.filterId || step.filterName, step.filterName, step.parameters || {}, index + 1);
      });

      pipelines.set(pipelineId, pipeline);

      res.json({ message: 'Pipeline updated successfully', pipeline: pipeline.toJSON() });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deletePipeline(req, res) {
    try {
      const { pipelineId } = req.params;
      const pipeline = pipelines.get(pipelineId);

      if (!pipeline) {
        return res.status(404).json({ error: 'Pipeline not found' });
      }

      pipelines.delete(pipelineId);
      res.json({ message: 'Pipeline deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async previewPipeline(req, res) {
    try {
      const { pipelineId } = req.params;
      const { image } = req.body;

      if (!image) {
        return res.status(400).json({ error: 'Image is required for preview' });
      }

      const pipeline = pipelines.get(pipelineId);
      if (!pipeline) {
        return res.status(404).json({ error: 'Pipeline not found' });
      }

      const buffer = Buffer.from(image.replace(/^data:image\/[a-zA-Z]+;base64,/, ''), 'base64');
      const processedBuffer = await pipelineProcessingService.processPipeline(buffer, pipeline);

      res.json({
        message: 'Pipeline preview generated',
        preview: `data:image/png;base64,${processedBuffer.toString('base64')}`
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new PipelineController();
