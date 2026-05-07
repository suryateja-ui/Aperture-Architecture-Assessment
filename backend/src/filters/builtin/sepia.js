const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Sepia',
    description: 'Apply sepia tone effect',
    parameters: { amount: 'number' }
  },
  process: async (imageBuffer) => {
    const image = await Jimp.read(imageBuffer);
    image.sepia();
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
