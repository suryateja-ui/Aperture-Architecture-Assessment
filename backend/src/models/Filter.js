/**
 * Scenario B: Filter Model (Third-Party)
 * Represents a third-party filter in the marketplace
 */

class Filter {
  constructor(filterId, developerId, name, description = '') {
    this.id = filterId;
    this.developerId = developerId;
    this.name = name;
    this.description = description;
    this.icon = null;
    this.category = 'custom'; // custom, enhancement, effect, transformation
    this.versions = []; // Array of versions
    this.currentVersionId = null;
    this.status = 'draft'; // draft, submitted, approved, rejected, published, deprecated
    this.rating = 0;
    this.reviewCount = 0;
    this.installCount = 0;
    this.price = 0; // 0 for free
    this.revenue = 0;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.rejectionReason = null;
  }

  addVersion(versionId, code, parameters, description) {
    const version = {
      id: versionId,
      code, // Sandboxed code
      parameters,
      description,
      createdAt: new Date(),
      status: 'active'
    };
    this.versions.push(version);
    this.currentVersionId = versionId;
    this.updatedAt = new Date();
    return version;
  }

  toJSON() {
    return {
      id: this.id,
      developerId: this.developerId,
      name: this.name,
      description: this.description,
      icon: this.icon,
      category: this.category,
      currentVersionId: this.currentVersionId,
      status: this.status,
      rating: this.rating,
      reviewCount: this.reviewCount,
      installCount: this.installCount,
      price: this.price,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = Filter;
