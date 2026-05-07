const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Invert',
    description: 'Invert image colors',
    parameters: {}
  },
  process: async (imageBuffer) => {
    const image = await Jimp.read(imageBuffer);
    image.invert();
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
