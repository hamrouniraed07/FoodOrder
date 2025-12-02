const express = require('express');
const {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
  getPopularMeals
} = require('../controllers/mealController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/popular', getPopularMeals);

router.route('/')
  .get(getAllMeals)
  .post(protect, authorize('admin'), createMeal);

router.route('/:id')
  .get(getMealById)
  .put(protect, authorize('admin'), updateMeal)
  .delete(protect, authorize('admin'), deleteMeal);

module.exports = router;