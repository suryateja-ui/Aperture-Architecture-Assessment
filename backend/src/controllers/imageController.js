/**
 * Image Controller
 * Handles single image processing (MVP)
 */

const builtinFilters = require('../filters/index');
const { v4: uuidv4 } = require('uuid');

class ImageController {
  async processImage(req, res) {
    try {
      const { filterName, parameters = {}, image } = req.body;

      if (!image) {
        return res.status(400).json({ error: 'Image is required' });
      }

      if (!filterName) {
        return res.status(400).json({ error: 'Filter name is required' });
      }

      const buffer = Buffer.from(image.replace(/^data:image\/[a-zA-Z]+;base64,/, ''), 'base64');
      const processedBuffer = await builtinFilters.applyFilter(buffer, filterName, parameters);
      const processedImage = `data:image/png;base64,${processedBuffer.toString('base64')}`;
      const imageId = `img-${uuidv4()}`;

      res.json({
        message: 'Image processed successfully',
        imageId,
        processedImage
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getImage(req, res) {
    try {
      const { id } = req.params;
      // TODO: Retrieve from storage
      res.status(404).json({ error: 'Image not found' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteImage(req, res) {
    try {
      const { id } = req.params;
      // TODO: Delete from storage
      res.json({ message: 'Image deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ImageController();
