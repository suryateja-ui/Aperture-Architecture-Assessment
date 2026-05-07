const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Grayscale',
    description: 'Convert image to grayscale',
    parameters: {}
  },
  process: async (imageBuffer) => {
    const image = await Jimp.read(imageBuffer);
    image.grayscale();
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
