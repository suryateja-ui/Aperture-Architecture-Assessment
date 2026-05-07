const Jimp = require('jimp');

module.exports = {
  metadata: {
    name: 'Saturate',
    description: 'Adjust color saturation',
    parameters: { value: 'number' }
  },
  process: async (imageBuffer, params) => {
    const value = Number(params.value) || 0;
    const image = await Jimp.read(imageBuffer);
    image.color([{ apply: 'saturate', params: [Math.round(value * 100)] }]);
    return image.getBufferAsync(Jimp.MIME_PNG);
  }
};
