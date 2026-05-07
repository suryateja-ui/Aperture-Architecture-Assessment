const express = require('express');
const router = express.Router();
const FilterController = require('../controllers/filterController');
const { authenticate, isDeveloper } = require('../middleware/auth');

// Scenario B: Developer Filter Management

// Public: List available built-in filters
router.get('/', FilterController.listBuiltInFilters);

// Developer: Submit new filter
router.post('/', authenticate, isDeveloper, FilterController.submitFilter);

// Developer: List my filters
router.get('/developer/my-filters', authenticate, isDeveloper, FilterController.getMyFilters);

// Developer: Update filter version
router.post('/:filterId/versions', authenticate, isDeveloper, FilterController.createVersion);

// Developer: Get filter analytics
router.get('/:filterId/analytics', authenticate, isDeveloper, FilterController.getAnalytics);

// Admin: Approve filter for marketplace
router.post('/:filterId/approve', authenticate, FilterController.approveFilter);

module.exports = router;
