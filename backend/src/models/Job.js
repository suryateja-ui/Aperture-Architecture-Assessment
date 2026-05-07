/**
 * Scenario A: Job Model
 * Represents a bulk processing job
 */

class Job {
  constructor(jobId, userId, pipelineId, config = {}) {
    this.id = jobId;
    this.userId = userId;
    this.pipelineId = pipelineId;
    this.status = 'pending'; // pending, processing, completed, failed, cancelled
    this.totalImages = 0;
    this.processedImages = 0;
    this.failedImages = 0;
    this.createdAt = new Date();
    this.startedAt = null;
    this.completedAt = null;
    this.storageLocation = config.storageLocation || null; // S3 or similar
    this.uploadMethod = config.uploadMethod || 's3'; // zip, s3, url
    this.s3Bucket = config.s3Bucket || null;
    this.s3Prefix = config.s3Prefix || '';
    this.imageUrls = Array.isArray(config.imageUrls) ? config.imageUrls : [];
    this.retryPolicy = config.retryPolicy || { maxRetries: 3, backoffMs: 1000 };
    this.results = [];
    this.errors = [];
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      pipelineId: this.pipelineId,
      status: this.status,
      progress: {
        total: this.totalImages,
        processed: this.processedImages,
        failed: this.failedImages,
        percentage: this.totalImages > 0 ? Math.round((this.processedImages / this.totalImages) * 100) : 0
      },
      createdAt: this.createdAt,
      startedAt: this.startedAt,
      completedAt: this.completedAt,
      storageLocation: this.storageLocation,
      uploadMethod: this.uploadMethod,
      s3Bucket: this.s3Bucket,
      s3Prefix: this.s3Prefix,
      imageUrls: this.imageUrls,
      results: this.results,
      errors: this.errors
    };
  }
}

module.exports = Job;
