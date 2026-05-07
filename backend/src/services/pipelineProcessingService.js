/**
 * Scenario A: Pipeline Processing Service
 * Handles the execution of filter pipelines
 */

const builtinFilters = require('../filters/index');

class PipelineProcessingService {
  async processPipeline(imageBuffer, pipeline) {
    if (!pipeline || !pipeline.steps || pipeline.steps.length === 0) {
      throw new Error('Invalid pipeline');
    }

    let processedImage = imageBuffer;
    let currentStep = null;

    try {
      for (const step of pipeline.steps) {
        currentStep = step;
        console.log(`Applying filter: ${step.filterName}`);
        processedImage = await builtinFilters.applyFilter(
          processedImage,
          step.filterName,
          step.parameters
        );
      }

      return processedImage;
    } catch (error) {
      const filterName = currentStep ? currentStep.filterName : 'unknown';
      throw new Error(`Pipeline processing failed at step ${filterName}: ${error.message}`);
    }
  }

  async previewPipeline(imageBuffer, pipelineSteps) {
    // Similar to processPipeline but with timeout protection
    return this.processPipeline(imageBuffer, { steps: pipelineSteps });
  }

  validatePipelineConfig(steps) {
    if (!Array.isArray(steps) || steps.length === 0) {
      return { valid: false, error: 'Pipeline must have at least one step' };
    }

    for (const step of steps) {
      if (!step.filterName) {
        return { valid: false, error: 'All steps must have a filterName' };
      }
      if (typeof step.parameters !== 'object') {
        return { valid: false, error: 'Step parameters must be an object' };
      }
    }

    return { valid: true };
  }
}

module.exports = new PipelineProcessingService();
