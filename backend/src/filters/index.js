// Core built-in filters for Aperture
// These are the MVP filters that come with the platform

const filters = {
  grayscale: require('./builtin/grayscale'),
  blur: require('./builtin/blur'),
  brightness: require('./builtin/brightness'),
  contrast: require('./builtin/contrast'),
  saturate: require('./builtin/saturate'),
  sepia: require('./builtin/sepia'),
  invert: require('./builtin/invert')
};

module.exports = {
  /**
   * Get a built-in filter by name
   * @param {string} filterName - Name of the filter
   * @returns {object} Filter metadata and processor
   */
  getFilter: (filterName) => {
    return filters[filterName] || null;
  },

  /**
   * List all available built-in filters
   * @returns {array} List of filter metadata
   */
  listFilters: () => {
    return Object.entries(filters).map(([name, filter]) => ({
      id: name,
      name: filter.metadata.name,
      description: filter.metadata.description,
      parameters: filter.metadata.parameters,
      type: 'builtin'
    }));
  },

  /**
   * Apply a filter to image data
   * @param {Buffer} imageBuffer - Image data
   * @param {string} filterName - Filter to apply
   * @param {object} params - Filter parameters
   * @returns {Promise<Buffer>} Processed image
   */
  applyFilter: async (imageBuffer, filterName, params = {}) => {
    const filter = filters[filterName];
    if (!filter) {
      throw new Error(`Filter not found: ${filterName}`);
    }
    return filter.process(imageBuffer, params);
  }
};
