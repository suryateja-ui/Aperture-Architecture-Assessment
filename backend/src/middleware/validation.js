/**
 * Middleware: Input Validation
 */

const validateImage = (req, res, next) => {
  if (!req.body.image && !req.files?.image) {
    return res.status(400).json({ error: 'Image is required' });
  }

  if (!req.body.filterId && !req.body.filterName) {
    return res.status(400).json({ error: 'Filter ID or name is required' });
  }

  next();
};

const validateBulkJob = (req, res, next) => {
  const { pipelineId, uploadMethod, images, s3Bucket, imageUrls } = req.body;

  if (!pipelineId) {
    return res.status(400).json({ error: 'Pipeline ID is required' });
  }

  if (!uploadMethod || !['direct','zip', 's3', 'url'].includes(uploadMethod)) {
    return res.status(400).json({ error: 'Valid upload method is required' });
  }

  if (uploadMethod === 'direct' && (!Array.isArray(images) || images.length === 0)) {
    return res.status(400).json({ error: 'At least one image must be provided for direct upload' });
  }

  if (uploadMethod === 's3' && !s3Bucket) {
    return res.status(400).json({ error: 'S3 bucket is required for S3 upload method' });
  }

  if (uploadMethod === 'url' && (!Array.isArray(imageUrls) || imageUrls.length === 0)) {
    return res.status(400).json({ error: 'At least one image URL is required for URL upload' });
  }

  if (uploadMethod === 'zip' && (!Array.isArray(images) || images.length === 0)) {
    return res.status(400).json({ error: 'At least one image must be provided for ZIP upload' });
  }

  next();
};

const validatePipeline = (req, res, next) => {
  const { name, steps } = req.body;

  if (!name || name.length < 3) {
    return res.status(400).json({ error: 'Pipeline name must be at least 3 characters' });
  }

  if (!Array.isArray(steps) || steps.length === 0) {
    return res.status(400).json({ error: 'Pipeline must have at least one step' });
  }

  next();
};

module.exports = {
  validateImage,
  validateBulkJob,
  validatePipeline
};
