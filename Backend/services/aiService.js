const axios = require('axios');

class AIService {
  constructor() {
    this.ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    this.model = process.env.OLLAMA_MODEL || 'llama3.2';
  }

  /**
   * Génère une recommandation de restaurant basée sur la cuisine choisie
   * @param {Array} restaurants - Liste des restaurants
   * @param {String} cuisineType - Type de cuisine (ex: 'Tunisienne')
   * @param {Object} userPreferences - Préférences de l'utilisateur (optionnel)
   * @returns {Object} - Recommandation avec restaurant et explication
   */
  async recommendRestaurant(restaurants, cuisineType, userPreferences = {}) {
    try {
      // Filtrer les restaurants par type de cuisine
      const filteredRestaurants = restaurants.filter(restaurant => 
        restaurant.cuisine.includes(cuisineType)
      );

      if (filteredRestaurants.length === 0) {
        return {
          success: false,
          message: `Aucun restaurant trouvé pour la cuisine ${cuisineType}`
        };
      }

      // Préparer les données pour l'IA
      const restaurantData = filteredRestaurants.map(r => ({
        id: r._id,
        name: r.name,
        description: r.description,
        rating: r.rating,
        reviewCount: r.reviewCount,
        deliveryTime: r.deliveryTime,
        deliveryFee: r.deliveryFee,
        minimumOrder: r.minimumOrder,
        cuisine: r.cuisine
      }));

      // Créer le prompt pour Llama
      const prompt = this.buildPrompt(restaurantData, cuisineType, userPreferences);

      // Appeler Ollama
      const response = await this.callOllama(prompt);

      // Parser la réponse
      const recommendation = this.parseRecommendation(response, filteredRestaurants);

      return {
        success: true,
        recommendation
      };

    } catch (error) {
      console.error('Erreur lors de la recommandation AI:', error);
      return {
        success: false,
        message: 'Erreur lors de la génération de la recommandation',
        error: error.message
      };
    }
  }

  /**
   * Construit le prompt pour Llama
   */
  buildPrompt(restaurants, cuisineType, userPreferences) {
    const { budget, prioritizeRating, prioritizeDeliveryTime, prioritizeFee } = userPreferences;

    let prompt = `Tu es un expert en recommandation de restaurants. Analyse les restaurants suivants de cuisine ${cuisineType} et recommande le MEILLEUR restaurant.

Restaurants disponibles:
${restaurants.map((r, index) => `
${index + 1}. ${r.name}
   - Description: ${r.description}
   - Note: ${r.rating}/5 (${r.reviewCount} avis)
   - Temps de livraison: ${r.deliveryTime}
   - Frais de livraison: ${r.deliveryFee} TND
   - Commande minimum: ${r.minimumOrder} TND
`).join('\n')}

`;

    // Ajouter les préférences utilisateur
    if (budget) {
      prompt += `\nBudget maximum: ${budget} TND\n`;
    }
    if (prioritizeRating) {
      prompt += `L'utilisateur privilégie les restaurants bien notés.\n`;
    }
    if (prioritizeDeliveryTime) {
      prompt += `L'utilisateur souhaite une livraison rapide.\n`;
    }
    if (prioritizeFee) {
      prompt += `L'utilisateur préfère des frais de livraison bas.\n`;
    }

    prompt += `
INSTRUCTIONS:
1. Analyse tous les critères (note, avis, temps de livraison, frais, commande minimum)
2. Prends en compte les préférences de l'utilisateur si elles sont mentionnées
3. Recommande UN SEUL restaurant (le meilleur)
4. Réponds UNIQUEMENT au format JSON suivant (sans texte avant ou après):
{
  "restaurantName": "nom du restaurant recommandé",
  "reason": "explication courte de pourquoi ce restaurant est le meilleur (2-3 phrases maximum)",
  "highlights": ["point fort 1", "point fort 2", "point fort 3"]
}`;

    return prompt;
  }

  /**
   * Appelle l'API Ollama
   */
  async callOllama(prompt) {
    try {
      const response = await axios.post(`${this.ollamaUrl}/api/generate`, {
        model: this.model,
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9,
        }
      }, {
        timeout: 60000 // 60 secondes
      });

      return response.data.response;
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Ollama n\'est pas accessible. Assurez-vous qu\'il est démarré (ollama serve)');
      }
      throw error;
    }
  }

  /**
   * Parse la réponse de Llama et trouve le restaurant correspondant
   */
  parseRecommendation(aiResponse, restaurants) {
    try {
      // Extraire le JSON de la réponse (au cas où il y a du texte avant/après)
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Format de réponse invalide');
      }

      const parsed = JSON.parse(jsonMatch[0]);
      
      // Trouver le restaurant recommandé
      const recommendedRestaurant = restaurants.find(r => 
        r.name.toLowerCase() === parsed.restaurantName.toLowerCase()
      );

      if (!recommendedRestaurant) {
        // Fallback: recommander le restaurant avec la meilleure note
        const bestRated = restaurants.reduce((best, current) => 
          current.rating > best.rating ? current : best
        );
        
        return {
          restaurant: bestRated,
          reason: parsed.reason || "Restaurant le mieux noté de la catégorie",
          highlights: parsed.highlights || [
            `Note exceptionnelle: ${bestRated.rating}/5`,
            `${bestRated.reviewCount} avis clients`,
            `Livraison en ${bestRated.deliveryTime}`
          ]
        };
      }

      return {
        restaurant: recommendedRestaurant,
        reason: parsed.reason,
        highlights: parsed.highlights
      };

    } catch (error) {
      console.error('Erreur lors du parsing:', error);
      // Fallback en cas d'erreur
      const bestRated = restaurants.reduce((best, current) => 
        current.rating > best.rating ? current : best
      );

      return {
        restaurant: bestRated,
        reason: "Recommandé pour son excellente réputation et sa qualité de service",
        highlights: [
          `Note: ${bestRated.rating}/5`,
          `${bestRated.reviewCount} avis`,
          `Livraison: ${bestRated.deliveryTime}`
        ]
      };
    }
  }

  /**
   * Génère des suggestions de plats basées sur les préférences
   */
  async suggestMeals(meals, userQuery) {
    try {
      const mealsData = meals.map(m => ({
        id: m._id,
        name: m.name,
        description: m.description,
        price: m.price,
        rating: m.rating,
        isVegetarian: m.isVegetarian,
        isVegan: m.isVegan,
        isPopular: m.isPopular
      }));

      const prompt = `Tu es un assistant culinaire expert. L'utilisateur demande: "${userQuery}"

Plats disponibles:
${mealsData.map((m, i) => `
${i + 1}. ${m.name} - ${m.price} TND
   ${m.description}
   Note: ${m.rating}/5
   ${m.isVegetarian ? '🌱 Végétarien' : ''}
   ${m.isVegan ? '🌿 Vegan' : ''}
   ${m.isPopular ? '⭐ Populaire' : ''}
`).join('\n')}

Recommande 3 plats qui correspondent le mieux à la demande. Réponds en JSON:
{
  "suggestions": [
    {
      "mealName": "nom du plat",
      "reason": "pourquoi ce plat correspond"
    }
  ]
}`;

      const response = await this.callOllama(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          success: true,
          suggestions: parsed.suggestions.map(s => {
            const meal = meals.find(m => m.name.toLowerCase() === s.mealName.toLowerCase());
            return {
              meal: meal || null,
              reason: s.reason
            };
          }).filter(s => s.meal !== null)
        };
      }

      return { success: false, message: 'Erreur de parsing' };

    } catch (error) {
      console.error('Erreur suggestion plats:', error);
      return { success: false, message: error.message };
    }
  }
}

module.exports = new AIService();