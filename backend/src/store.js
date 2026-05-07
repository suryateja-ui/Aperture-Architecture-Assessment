const jobs = new Map();
const pipelines = new Map();
const subscriptions = new Map();
const filters = new Map([
  ['filter-grayscale', {
    id: 'filter-grayscale',
    name: 'Grayscale',
    category: 'enhancement',
    description: 'Convert images to grayscale.',
    price: 0,
    rating: 4.6,
    icon: '⚫'
  }],
  ['filter-blur', {
    id: 'filter-blur',
    name: 'Blur',
    category: 'effect',
    description: 'Apply a soft blur effect.',
    price: 0,
    rating: 4.4,
    icon: '💨'
  }],
  ['filter-sepia', {
    id: 'filter-sepia',
    name: 'Sepia',
    category: 'effect',
    description: 'Add a warm sepia tone.',
    price: 0,
    rating: 4.5,
    icon: '📷'
  }],
  ['filter-invert', {
    id: 'filter-invert',
    name: 'Invert',
    category: 'transformation',
    description: 'Invert image colors for a dramatic effect.',
    price: 0,
    rating: 4.3,
    icon: '🔄'
  }],
  ['filter-contrast', {
    id: 'filter-contrast',
    name: 'Contrast',
    category: 'enhancement',
    description: 'Adjust the contrast to make colors pop.',
    price: 0,
    rating: 4.5,
    icon: '◆'
  }],
  ['filter-brightness', {
    id: 'filter-brightness',
    name: 'Brightness',
    category: 'enhancement',
    description: 'Change the brightness of the image.',
    price: 0,
    rating: 4.4,
    icon: '☀️'
  }],
  ['filter-saturate', {
    id: 'filter-saturate',
    name: 'Saturate',
    category: 'enhancement',
    description: 'Boost color saturation.',
    price: 0,
    rating: 4.4,
    icon: '🎨'
  }]
]);

module.exports = {
  jobs,
  pipelines,
  subscriptions,
  filters
};
