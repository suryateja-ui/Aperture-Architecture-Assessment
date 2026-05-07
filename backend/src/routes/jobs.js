const express = require('express');
const router = express.Router();
const JobController = require('../controllers/jobController');
const { validateBulkJob } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');

// Scenario A: Bulk Processing Pipeline

// Create bulk job
router.post('/', authenticate, validateBulkJob, JobController.createJob);

// Get job status
router.get('/:jobId', authenticate, JobController.getJobStatus);

// List user's jobs
router.get('/', authenticate, JobController.listJobs);

// Cancel job
router.delete('/:jobId', authenticate, JobController.cancelJob);

// Get job progress
router.get('/:jobId/progress', authenticate, JobController.getProgress);

module.exports = router;
