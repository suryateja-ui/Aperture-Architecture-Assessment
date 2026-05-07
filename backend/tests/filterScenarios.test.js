/**
 * Image Filter Test Scenarios
 * Scenario A: Single filter application
 * Scenario B: Multiple filters chained application
 */

const filters = require('../src/filters');

describe('Image Filter Scenarios', () => {
  
  // Mock image buffer for testing
  const mockImageBuffer = Buffer.from([
    0xFF, 0x00, 0x00, 0xFF,  // Red pixel
    0x00, 0xFF, 0x00, 0xFF,  // Green pixel
    0x00, 0x00, 0xFF, 0xFF,  // Blue pixel
    0xFF, 0xFF, 0xFF, 0xFF   // White pixel
  ]);

  // ============================================
  // SCENARIO A: Single Filter Application
  // ============================================
  describe('Scenario A: Single Filter Application', () => {
    
    it('should apply grayscale filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'grayscale', {});
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply blur filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'blur', { 
        radius: 5 
      });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply brightness filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'brightness', { 
        value: 1.5 
      });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply contrast filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'contrast', { 
        value: 1.2 
      });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply sepia filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'sepia', {});
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply invert filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'invert', {});
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply saturate filter to image', async () => {
      const result = await filters.applyFilter(mockImageBuffer, 'saturate', { 
        value: 1.5 
      });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should throw error for non-existent filter', async () => {
      await expect(
        filters.applyFilter(mockImageBuffer, 'nonexistent', {})
      ).rejects.toThrow('Filter not found: nonexistent');
    });
  });

  // ============================================
  // SCENARIO B: Multiple Filters Chained
  // ============================================
  describe('Scenario B: Multiple Filters Chained Application', () => {
    
    it('should apply grayscale then brightness', async () => {
      let result = await filters.applyFilter(mockImageBuffer, 'grayscale', {});
      result = await filters.applyFilter(result, 'brightness', { value: 1.5 });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply blur then contrast', async () => {
      let result = await filters.applyFilter(mockImageBuffer, 'blur', { radius: 5 });
      result = await filters.applyFilter(result, 'contrast', { value: 1.2 });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply sepia then saturate', async () => {
      let result = await filters.applyFilter(mockImageBuffer, 'sepia', {});
      result = await filters.applyFilter(result, 'saturate', { value: 1.5 });
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply complex filter chain', async () => {
      let result = mockImageBuffer;
      // Chain: grayscale -> brightness -> contrast -> invert
      result = await filters.applyFilter(result, 'grayscale', {});
      result = await filters.applyFilter(result, 'brightness', { value: 1.2 });
      result = await filters.applyFilter(result, 'contrast', { value: 1.1 });
      result = await filters.applyFilter(result, 'invert', {});
      expect(result).toBeDefined();
      expect(Buffer.isBuffer(result)).toBe(true);
    });

    it('should apply filters in sequence and maintain buffer integrity', async () => {
      let result = mockImageBuffer;
      const filterChain = [
        { name: 'grayscale', params: {} },
        { name: 'blur', params: { radius: 3 } },
        { name: 'brightness', params: { value: 1.3 } },
        { name: 'saturate', params: { value: 1.2 } }
      ];

      for (const filter of filterChain) {
        result = await filters.applyFilter(result, filter.name, filter.params);
        expect(Buffer.isBuffer(result)).toBe(true);
      }
    });
  });

  // ============================================
  // Helper: List Available Filters
  // ============================================
  describe('Filter Information', () => {
    
    it('should list all available filters', () => {
      const availableFilters = filters.listFilters();
      expect(Array.isArray(availableFilters)).toBe(true);
      expect(availableFilters.length).toBeGreaterThan(0);
    });

    it('should retrieve filter metadata', () => {
      const grayscaleFilter = filters.getFilter('grayscale');
      expect(grayscaleFilter).toBeDefined();
      expect(grayscaleFilter.metadata).toBeDefined();
      expect(grayscaleFilter.metadata.name).toBe('Grayscale');
    });
  });
});
