const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Brightness',
    description: 'Adjust brightness',
    parameters: { value: 'number' }
  },
  process: async (imageBuffer, params) => {
    const value = Number(params.value) || 0;
    const image = await Jimp.read(imageBuffer);
    image.brightness(value);
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
