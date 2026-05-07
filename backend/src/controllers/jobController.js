/**
 * Scenario A: Job Controller
 * Handles bulk processing job endpoints
 */

const Job = require('../models/Job');
const jobQueueService = require('../services/jobQueueService');
const { v4: uuidv4 } = require('uuid');

class JobController {
  async createJob(req, res) {
    try {
      const {
        pipelineId,
        uploadMethod,
        s3Bucket,
        s3Prefix,
        imageUrls = [],
        images = []
      } = req.body;
      const userId = req.user.id;

      const jobId = `job-${uuidv4()}`;
      const job = new Job(jobId, userId, pipelineId, {
        uploadMethod,
        s3Bucket,
        s3Prefix,
        imageUrls: Array.isArray(imageUrls) ? imageUrls : []
      });

      job.storageLocation = uploadMethod === 's3' ? `s3://${s3Bucket}/${s3Prefix || ''}` : null;
      job.totalImages = uploadMethod === 'url' ? imageUrls.length : Array.isArray(images) ? images.length : 0;
      job.images = Array.isArray(images) ? images : [];

      const createdJob = await jobQueueService.enqueueJob(job);

      res.status(201).json({
        message: 'Job created successfully',
        job: createdJob.toJSON()
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getJobStatus(req, res) {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;

      const job = await jobQueueService.getJobStatus(jobId);

      if (!job || job.userId !== userId) {
        return res.status(404).json({ error: 'Job not found' });
      }

      res.json(job.toJSON());
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async listJobs(req, res) {
    try {
      const userId = req.user.id;
      const { limit = 50, offset = 0 } = req.query;

      // TODO: Implement pagination with database
      res.json({
        jobs: [],
        total: 0,
        limit,
        offset
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProgress(req, res) {
    try {
      const { jobId } = req.params;
      const job = await jobQueueService.getJobStatus(jobId);

      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }

      res.json({
        jobId,
        status: job.status,
        progress: {
          total: job.totalImages,
          processed: job.processedImages,
          failed: job.failedImages,
          percentage: job.totalImages > 0 ? Math.round((job.processedImages / job.totalImages) * 100) : 0
        },
        errors: job.errors || []
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async cancelJob(req, res) {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;

      const job = await jobQueueService.getJobStatus(jobId);

      if (!job || job.userId !== userId) {
        return res.status(404).json({ error: 'Job not found' });
      }

      const cancelledJob = await jobQueueService.cancelJob(jobId);
      res.json({
        message: 'Job cancelled successfully',
        job: cancelledJob.toJSON()
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new JobController();
