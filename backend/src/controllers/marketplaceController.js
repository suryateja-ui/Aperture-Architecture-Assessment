/**
 * Scenario B: Marketplace Controller
 * Handles marketplace operations
 */

const marketplaceService = require('../services/marketplaceService');

class MarketplaceController {
  async listFilters(req, res) {
    try {
      const { category, priceMax, rating, limit, offset } = req.query;

      const filters = await marketplaceService.listAvailableFilters({
        category,
        priceMax: priceMax ? parseInt(priceMax) : undefined,
        rating: rating ? parseFloat(rating) : undefined,
        limit: limit ? parseInt(limit) : 50,
        offset: offset ? parseInt(offset) : 0
      });

      res.json({ filters });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getFilterDetails(req, res) {
    try {
      const { filterId } = req.params;
      // TODO: Get from database
      res.status(404).json({ error: 'Filter not found' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async subscribeToFilter(req, res) {
    try {
      const { filterId } = req.body;
      const userId = req.user.id;

      const subscription = await marketplaceService.subscribeUser(userId, filterId);

      res.status(201).json({
        message: 'Subscribed to filter successfully',
        subscription
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async listSubscriptions(req, res) {
    try {
      const userId = req.user.id;

      const subscriptions = await marketplaceService.getUserSubscriptions(userId);

      res.json({ subscriptions });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async unsubscribe(req, res) {
    try {
      const { subscriptionId } = req.params;
      // TODO: Update subscription status to 'cancelled'
      res.json({ message: 'Unsubscribed successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getReviews(req, res) {
    try {
      const { filterId } = req.params;
      // TODO: Get reviews from database
      res.json({ reviews: [] });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new MarketplaceController();
