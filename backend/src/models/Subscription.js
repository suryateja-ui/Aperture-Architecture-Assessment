/**
 * Scenario B: Subscription Model
 * Represents a user's subscription to a third-party filter
 */

class Subscription {
  constructor(subscriptionId, userId, filterId, filterName) {
    this.id = subscriptionId;
    this.userId = userId;
    this.filterId = filterId;
    this.filterName = filterName;
    this.status = 'active'; // active, cancelled, expired
    this.subscriptionType = 'free'; // free, monthly, annual, lifetime
    this.subscribedAt = new Date();
    this.renewalDate = null;
    this.cancelledAt = null;
    this.usageCount = 0;
    this.lastUsedAt = null;
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      filterId: this.filterId,
      filterName: this.filterName,
      status: this.status,
      subscriptionType: this.subscriptionType,
      subscribedAt: this.subscribedAt,
      renewalDate: this.renewalDate,
      usageCount: this.usageCount,
      lastUsedAt: this.lastUsedAt
    };
  }
}

module.exports = Subscription;
