const express = require('express');
const router = express.Router();
const ImageController = require('../controllers/imageController');
const { validateImage } = require('../middleware/validation');

// Single image processing (MVP - synchronous)
router.post('/process', validateImage, ImageController.processImage);

// Get processed image
router.get('/:id', ImageController.getImage);

// Delete image
router.delete('/:id', ImageController.deleteImage);

module.exports = router;
