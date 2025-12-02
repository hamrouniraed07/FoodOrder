const express = require('express');
const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  markAsHelpful,
  respondToReview
} = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getAllReviews)
  .post(protect, createReview);

router.route('/:id')
  .get(getReviewById)
  .put(protect, updateReview)
  .delete(protect, deleteReview);

router.put('/:id/helpful', protect, markAsHelpful);
router.put('/:id/response', protect, authorize('admin'), respondToReview);

module.exports = router;