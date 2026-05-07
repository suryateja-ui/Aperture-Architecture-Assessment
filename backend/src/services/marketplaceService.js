/**
 * Scenario B: Marketplace Service
 * Handles filter marketplace operations
 */

class MarketplaceService {
  constructor() {
    this.filters = new Map(); // In-memory storage
    this.subscriptions = new Map();
    this.seedFilters();
  }

  seedFilters() {
    if (this.filters.size === 0) {
      const sampleFilters = [
        {
          id: 'filter-grayscale',
          name: 'Grayscale',
          description: 'Convert your image to grayscale.',
          category: 'enhancement',
          price: 0,
          rating: 4.6,
          icon: '⚫',
          status: 'published',
          installCount: 0
        },
        {
          id: 'filter-blur',
          name: 'Blur',
          description: 'Apply a soft blur effect to the image.',
          category: 'effect',
          price: 0,
          rating: 4.4,
          icon: '💨',
          status: 'published',
          installCount: 0
        },
        {
          id: 'filter-sepia',
          name: 'Sepia',
          description: 'Add a warm, vintage tone to your image.',
          category: 'effect',
          price: 0,
          rating: 4.5,
          icon: '📷',
          status: 'published',
          installCount: 0
        },
        {
          id: 'filter-invert',
          name: 'Invert',
          description: 'Invert colors for a dramatic effect.',
          category: 'transformation',
          price: 0,
          rating: 4.3,
          icon: '🔄',
          status: 'published',
          installCount: 0
        }
      ];

      sampleFilters.forEach((filter) => this.filters.set(filter.id, filter));
    }
  }

  async listAvailableFilters(filters = {}) {
    const { category, priceMax, rating, limit = 50, offset = 0 } = filters;

    let availableFilters = Array.from(this.filters.values()).filter(
      f => f.status === 'published'
    );

    if (category && category !== 'all') {
      availableFilters = availableFilters.filter(f => f.category === category);
    }

    if (priceMax !== undefined) {
      availableFilters = availableFilters.filter(f => f.price <= priceMax);
    }

    if (rating !== undefined) {
      availableFilters = availableFilters.filter(f => f.rating >= rating);
    }

    return availableFilters
      .slice(offset, offset + limit)
      .map(f => ({ ...f }));
  }

  async subscribeUser(userId, filterId) {
    const filter = this.filters.get(filterId);
    if (!filter) {
      throw new Error('Filter not found');
    }

    const subscription = {
      id: `sub-${userId}-${filterId}`,
      userId,
      filterId,
      filterName: filter.name,
      status: 'active',
      subscriptionType: filter.price === 0 ? 'free' : 'monthly',
      subscribedAt: new Date()
    };

    this.subscriptions.set(subscription.id, subscription);
    filter.installCount += 1;

    return subscription;
  }

  async getUserSubscriptions(userId) {
    return Array.from(this.subscriptions.values())
      .filter(sub => sub.userId === userId && sub.status === 'active')
      .map(sub => ({
        ...sub,
        filter: this.filters.get(sub.filterId)?.toJSON()
      }));
  }

  async recordFilterUsage(userId, filterId) {
    const subscriptions = Array.from(this.subscriptions.values()).filter(
      sub => sub.userId === userId && sub.filterId === filterId
    );

    subscriptions.forEach(sub => {
      sub.usageCount += 1;
      sub.lastUsedAt = new Date();
    });

    const filter = this.filters.get(filterId);
    if (filter) {
      filter.installCount += 1;
    }
  }

  async getFilterAnalytics(filterId) {
    const filter = this.filters.get(filterId);
    if (!filter) {
      throw new Error('Filter not found');
    }

    const subscriptions = Array.from(this.subscriptions.values()).filter(
      sub => sub.filterId === filterId && sub.status === 'active'
    );

    return {
      filterId,
      filterName: filter.name,
      totalInstalls: filter.installCount,
      activeSubscriptions: subscriptions.length,
      totalUsage: subscriptions.reduce((sum, sub) => sum + sub.usageCount, 0),
      averageRating: filter.rating,
      revenue: filter.revenue
    };
  }
}

module.exports = new MarketplaceService();
