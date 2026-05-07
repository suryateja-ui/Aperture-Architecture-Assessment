const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Contrast',
    description: 'Adjust contrast',
    parameters: { value: 'number' }
  },
  process: async (imageBuffer, params) => {
    const value = Number(params.value) || 0;
    const image = await Jimp.read(imageBuffer);
    image.contrast(value);
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
