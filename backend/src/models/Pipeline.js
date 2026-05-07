/**
 * Scenario A: Pipeline Model
 * Represents a filter pipeline (sequence of filters to apply)
 */

class Pipeline {
  constructor(pipelineId, userId, name, description = '') {
    this.id = pipelineId;
    this.userId = userId;
    this.name = name;
    this.description = description;
    this.steps = []; // Array of {filterId, filterName, parameters, order}
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.isPublic = false;
    this.usageCount = 0;
    this.version = 1;
  }

  addStep(filterId, filterName, parameters, order) {
    this.steps.push({
      filterId,
      filterName,
      parameters,
      order: order || this.steps.length + 1
    });
    this.steps.sort((a, b) => a.order - b.order);
    this.updatedAt = new Date();
  }

  removeStep(filterId) {
    this.steps = this.steps.filter(step => step.filterId !== filterId);
    this.steps.forEach((step, index) => {
      step.order = index + 1;
    });
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      description: this.description,
      steps: this.steps,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      isPublic: this.isPublic,
      usageCount: this.usageCount,
      version: this.version
    };
  }
}

module.exports = Pipeline;
