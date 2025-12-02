const Restaurant = require('../models/Restaurant');
const Meal = require('../models/Meal');


const getAllRestaurants = async (req, res) => {
  try {
    const { search, cuisine, sort, page = 1, limit = 10 } = req.query;
    
    let query = { isActive: true };

    // Recherche par nom ou description
    if (search) {
      query.$text = { $search: search };
    }

    // Filtrer par type de cuisine
    if (cuisine) {
      query.cuisine = cuisine;
    }

    // Options de tri
    let sortOptions = {};
    if (sort === 'rating') sortOptions = { rating: -1 };
    else if (sort === 'name') sortOptions = { name: 1 };
    else sortOptions = { createdAt: -1 };

    const skip = (page - 1) * limit;

    const restaurants = await Restaurant.find(query)
      .sort(sortOptions)
      .limit(parseInt(limit))
      .skip(skip)
      .populate('categories');

    const total = await Restaurant.countDocuments(query);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      restaurants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des restaurants',
      error: error.message
    });
  }
};


const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id)
      .populate('categories');

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant non trouvé'
      });
    }

    // Récupérer les plats du restaurant
    const meals = await Meal.find({ restaurant: req.params.id, isAvailable: true })
      .populate('category');

    res.status(200).json({
      success: true,
      restaurant: {
        ...restaurant.toObject(),
        meals
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du restaurant',
      error: error.message
    });
  }
};


const createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Restaurant créé avec succès',
      restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du restaurant',
      error: error.message
    });
  }
};

const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Restaurant mis à jour avec succès',
      restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du restaurant',
      error: error.message
    });
  }
};


const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant non trouvé'
      });
    }

    // Supprimer aussi les catégories et plats associés
    await Meal.deleteMany({ restaurant: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Restaurant supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du restaurant',
      error: error.message
    });
  }
};

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
};