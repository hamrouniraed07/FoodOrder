const Restaurant = require('../models/Restaurant');
const Meal = require('../models/Meal');
const aiService = require('../services/aiService');

/**
 * @desc    Obtenir une recommandation de restaurant par cuisine
 * @route   POST /api/ai/recommend-restaurant
 * @access  Public
 */
exports.recommendRestaurant = async (req, res) => {
  try {
    const { cuisineType, userPreferences } = req.body;

    if (!cuisineType) {
      return res.status(400).json({
        success: false,
        message: 'Le type de cuisine est requis'
      });
    }

    // Récupérer tous les restaurants actifs
    const restaurants = await Restaurant.find({ isActive: true })
      .select('name description cuisine rating reviewCount deliveryTime deliveryFee minimumOrder image address')
      .lean();

    // Obtenir la recommandation via l'IA
    const result = await aiService.recommendRestaurant(
      restaurants, 
      cuisineType, 
      userPreferences || {}
    );

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json({
      success: true,
      data: result.recommendation
    });

  } catch (error) {
    console.error('Erreur recommandation restaurant:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la recommandation',
      error: error.message
    });
  }
};

/**
 * @desc    Obtenir des suggestions de plats
 * @route   POST /api/ai/suggest-meals
 * @access  Public
 */
exports.suggestMeals = async (req, res) => {
  try {
    const { restaurantId, query } = req.body;

    if (!restaurantId || !query) {
      return res.status(400).json({
        success: false,
        message: 'L\'ID du restaurant et la requête sont requis'
      });
    }

    // Récupérer les plats du restaurant
    const meals = await Meal.find({ 
      restaurant: restaurantId,
      isAvailable: true 
    }).lean();

    if (meals.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aucun plat disponible pour ce restaurant'
      });
    }

    // Obtenir les suggestions via l'IA
    const result = await aiService.suggestMeals(meals, query);

    if (!result.success) {
      return res.status(500).json(result);
    }

    res.status(200).json({
      success: true,
      data: result.suggestions
    });

  } catch (error) {
    console.error('Erreur suggestion plats:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la suggestion',
      error: error.message
    });
  }
};

/**
 * @desc    Comparer plusieurs restaurants
 * @route   POST /api/ai/compare-restaurants
 * @access  Public
 */
exports.compareRestaurants = async (req, res) => {
  try {
    const { restaurantIds } = req.body;

    if (!restaurantIds || restaurantIds.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Au moins 2 restaurants sont requis pour la comparaison'
      });
    }

    // Récupérer les restaurants
    const restaurants = await Restaurant.find({
      _id: { $in: restaurantIds }
    }).lean();

    if (restaurants.length < 2) {
      return res.status(404).json({
        success: false,
        message: 'Restaurants non trouvés'
      });
    }

    // Créer le prompt de comparaison
    const restaurantData = restaurants.map(r => ({
      name: r.name,
      description: r.description,
      rating: r.rating,
      reviewCount: r.reviewCount,
      deliveryTime: r.deliveryTime,
      deliveryFee: r.deliveryFee,
      minimumOrder: r.minimumOrder,
      cuisine: r.cuisine
    }));

    const prompt = `Compare ces restaurants et dis lequel est le meilleur choix:

${restaurantData.map((r, i) => `
Restaurant ${i + 1}: ${r.name}
- Cuisine: ${r.cuisine.join(', ')}
- Note: ${r.rating}/5 (${r.reviewCount} avis)
- Livraison: ${r.deliveryTime} - ${r.deliveryFee} TND
- Commande minimum: ${r.minimumOrder} TND
- Description: ${r.description}
`).join('\n')}

Réponds en JSON:
{
  "winner": "nom du meilleur restaurant",
  "comparison": "analyse comparative détaillée",
  "strengths": {
    "Restaurant 1": ["force 1", "force 2"],
    "Restaurant 2": ["force 1", "force 2"]
  }
}`;

    const response = await aiService.callOllama(prompt);
    const jsonMatch = response.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return res.status(200).json({
        success: true,
        data: {
          comparison: parsed,
          restaurants
        }
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erreur lors de la comparaison'
    });

  } catch (error) {
    console.error('Erreur comparaison restaurants:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

/**
 * @desc    Vérifier le statut d'Ollama
 * @route   GET /api/ai/status
 * @access  Public
 */
exports.checkStatus = async (req, res) => {
  try {
    const response = await aiService.callOllama('Réponds juste "OK"');
    
    res.status(200).json({
      success: true,
      message: 'Ollama est opérationnel',
      model: aiService.model
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Ollama n\'est pas accessible',
      error: error.message
    });
  }
};