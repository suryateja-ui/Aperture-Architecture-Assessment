const express = require('express');
const router = express.Router();
const MarketplaceController = require('../controllers/marketplaceController');
const { authenticate } = require('../middleware/auth');

// Scenario B: Third-Party Filter Marketplace

// List available filters
router.get('/filters', MarketplaceController.listFilters);

// Get filter details
router.get('/filters/:filterId', MarketplaceController.getFilterDetails);

// Purchase/subscribe to filter
router.post('/subscriptions', authenticate, MarketplaceController.subscribeToFilter);

// List user subscriptions
router.get('/subscriptions', authenticate, MarketplaceController.listSubscriptions);

// Unsubscribe from filter
router.delete('/subscriptions/:subscriptionId', authenticate, MarketplaceController.unsubscribe);

// Get filter reviews
router.get('/filters/:filterId/reviews', MarketplaceController.getReviews);

module.exports = router;
