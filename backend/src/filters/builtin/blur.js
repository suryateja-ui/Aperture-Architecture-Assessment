const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Blur',
    description: 'Apply blur effect',
    parameters: { intensity: 'number' }
  },
  process: async (imageBuffer, params) => {
    const intensity = Number(params.intensity) || 5;
    const image = await Jimp.read(imageBuffer);
    image.blur(intensity);
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
