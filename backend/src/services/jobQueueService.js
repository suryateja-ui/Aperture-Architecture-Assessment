/**
 * Scenario A: Job Queue Service
 * Manages job queuing, processing, and state management using in-memory storage.
 */

const http = require('http');
const https = require('https');
const { URL } = require('url');
const pipelineProcessingService = require('./pipelineProcessingService');
const s3Service = require('./s3Service');
const { pipelines } = require('../store');

class JobQueueService {
  constructor() {
    this.jobs = new Map();
    this.activeTimers = new Map();
  }

  async enqueueJob(job) {
    job.status = 'queued';
    job.startedAt = null;
    job.completedAt = null;
    job.processedImages = 0;
    job.failedImages = 0;
    job.results = [];

    this.jobs.set(job.id, job);
    const timer = setTimeout(() => {
      this.activeTimers.delete(job.id);
      this.processJob(job.id);
    }, 100);
    this.activeTimers.set(job.id, timer);
    return job;
  }

  async getJobStatus(jobId) {
    return this.jobs.get(jobId);
  }

  async updateJobProgress(jobId, processed, failed) {
    const job = this.jobs.get(jobId);
    if (job) {
      job.processedImages = processed;
      job.failedImages = failed;
      if (processed + failed >= job.totalImages) {
        job.status = job.failedImages > 0 ? 'failed' : 'completed';
        job.completedAt = new Date();
      }
    }
    return job;
  }

  async cancelJob(jobId) {
    const job = this.jobs.get(jobId);
    if (job) {
      job.status = 'cancelled';
      const timer = this.activeTimers.get(jobId);
      if (timer) {
        clearTimeout(timer);
        this.activeTimers.delete(jobId);
      }
    }
    return job;
  }

  async processJob(jobId) {
    const job = this.jobs.get(jobId);
    if (!job || job.status === 'cancelled') {
      return;
    }

    job.status = 'processing';
    job.startedAt = new Date();
    this.jobs.set(jobId, job);

    const pipeline = pipelines.get(job.pipelineId);
    if (!pipeline) {
      job.status = 'failed';
      job.errors.push({ message: 'Pipeline not found' });
      this.jobs.set(jobId, job);
      return;
    }

    let images = [];
    try {
      images = await this.loadJobImages(job);
    } catch (loadError) {
      job.status = 'failed';
      job.errors.push({ message: loadError.message });
      this.jobs.set(jobId, job);
      return;
    }

    job.totalImages = images.length;
    this.jobs.set(jobId, job);

    for (let index = 0; index < images.length; index += 1) {
      if (job.status === 'cancelled') {
        break;
      }

      const imageData = images[index];
      try {
        let buffer;

        if (Buffer.isBuffer(imageData)) {
          buffer = imageData;
        } else if (imageData && imageData.buffer && Buffer.isBuffer(imageData.buffer)) {
          buffer = imageData.buffer;
        } else if (typeof imageData === 'string' && imageData.startsWith('data:image')) {
          buffer = Buffer.from(imageData.replace(/^data:image\/[a-zA-Z]+;base64,/, ''), 'base64');
        } else if (typeof imageData === 'string') {
          buffer = Buffer.from(imageData, 'base64');
        } else {
          throw new Error('Unsupported image payload format');
        }

        const processedBuffer = await pipelineProcessingService.processPipeline(buffer, pipeline);
        const processedBase64 = `data:image/png;base64,${processedBuffer.toString('base64')}`;

        job.results.push({
          index,
          status: 'processed',
          output: processedBase64
        });
        job.processedImages += 1;
      } catch (error) {
        job.results.push({
          index,
          status: 'failed',
          error: error.message
        });
        job.failedImages += 1;
        job.errors.push({ index, message: error.message });
      }

      this.jobs.set(jobId, job);
      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    if (job.status !== 'cancelled') {
      job.status = job.failedImages > 0 ? 'failed' : 'completed';
      job.completedAt = new Date();
      this.jobs.set(jobId, job);
    }
  }

  async loadJobImages(job) {
    if (job.uploadMethod === 's3') {
      const items = await s3Service.fetchS3Images(job.s3Bucket, job.s3Prefix);
      if (!items.length) {
        throw new Error('No supported image objects were found in the configured S3 bucket/prefix');
      }
      return items.map((item) => item.buffer);
    }

    if (job.uploadMethod === 'url') {
      if (!Array.isArray(job.imageUrls) || job.imageUrls.length === 0) {
        throw new Error('No image URLs were provided for URL upload');
      }

      const fetchedImages = [];
      for (const imageUrl of job.imageUrls) {
        const buffer = await this.downloadUrlBuffer(imageUrl);
        fetchedImages.push(buffer);
      }
      return fetchedImages;
    }

    return Array.isArray(job.images) ? job.images : [];
  }

  downloadUrlBuffer(urlString) {
    return new Promise((resolve, reject) => {
      let url;
      try {
        url = new URL(urlString);
      } catch (error) {
        return reject(new Error(`Invalid URL: ${urlString}`));
      }

      const client = url.protocol === 'https:' ? https : http;
      const request = client.get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return resolve(this.downloadUrlBuffer(res.headers.location));
        }

        if (res.statusCode !== 200) {
          return reject(new Error(`Failed to download image from URL ${urlString}: ${res.statusCode}`));
        }

        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks)));
      });

      request.on('error', reject);
      request.on('timeout', () => {
        request.destroy(new Error(`Request timed out for URL: ${urlString}`));
      });
    });
  }
}

module.exports = new JobQueueService();
