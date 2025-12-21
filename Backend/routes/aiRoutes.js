const express = require('express');
const router = express.Router();
const {
  recommendRestaurant,
  suggestMeals,
  compareRestaurants,
  checkStatus
} = require('../controllers/aiController');

// Vérifier le statut d'Ollama
router.get('/status', checkStatus);

// Recommander un restaurant par type de cuisine
router.post('/recommend-restaurant', recommendRestaurant);

// Suggérer des plats basés sur une requête
router.post('/suggest-meals', suggestMeals);

// Comparer plusieurs restaurants
router.post('/compare-restaurants', compareRestaurants);

module.exports = router;