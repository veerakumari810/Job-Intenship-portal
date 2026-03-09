const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', jobController.getJobs);
router.get('/:id', jobController.getJob);

// Protected routes
router.get('/user/applications', protect, jobController.getUserApplications);
router.post('/:id/apply', protect, jobController.applyJob);

// Admin only routes
router.post('/', protect, authorize('admin'), jobController.createJob);
router.put('/:id', protect, authorize('admin'), jobController.updateJob);
router.delete('/:id', protect, authorize('admin'), jobController.deleteJob);

module.exports = router;
