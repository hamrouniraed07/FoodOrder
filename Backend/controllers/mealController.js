const Meal = require('../models/Meal');


const getAllMeals = async (req, res) => {
  try {
    const { 
      restaurant, 
      category, 
      search, 
      isVegetarian, 
      isVegan,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 20
    } = req.query;

    let query = { isAvailable: true };

    if (restaurant) query.restaurant = restaurant;
    if (category) query.category = category;
    if (isVegetarian === 'true') query.isVegetarian = true;
    if (isVegan === 'true') query.isVegan = true;
    
    if (search) {
      query.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    let sortOptions = {};
    if (sort === 'price-asc') sortOptions = { price: 1 };
    else if (sort === 'price-desc') sortOptions = { price: -1 };
    else if (sort === 'popular') sortOptions = { soldCount: -1 };
    else if (sort === 'rating') sortOptions = { rating: -1 };
    else sortOptions = { createdAt: -1 };

    const skip = (page - 1) * limit;

    const meals = await Meal.find(query)
      .sort(sortOptions)
      .limit(parseInt(limit))
      .skip(skip)
      .populate('restaurant', 'name image')
      .populate('category', 'name');

    const total = await Meal.countDocuments(query);

    res.status(200).json({
      success: true,
      count: meals.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      meals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des plats',
      error: error.message
    });
  }
};



const getMealById = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id)
      .populate('restaurant')
      .populate('category');

    if (!meal) {
      return res.status(404).json({
        success: false,
        message: 'Plat non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du plat',
      error: error.message
    });
  }
};

const createMeal = async (req, res) => {
  try {
    const meal = await Meal.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Plat créé avec succès',
      meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du plat',
      error: error.message
    });
  }
};


const updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!meal) {
      return res.status(404).json({
        success: false,
        message: 'Plat non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Plat mis à jour avec succès',
      meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du plat',
      error: error.message
    });
  }
};


const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findByIdAndDelete(req.params.id);

    if (!meal) {
      return res.status(404).json({
        success: false,
        message: 'Plat non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Plat supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du plat',
      error: error.message
    });
  }
};


const getPopularMeals = async (req, res) => {
  try {
    const meals = await Meal.find({ isAvailable: true, isPopular: true })
      .sort({ soldCount: -1 })
      .limit(10)
      .populate('restaurant', 'name image')
      .populate('category', 'name');

    res.status(200).json({
      success: true,
      count: meals.length,
      meals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des plats populaires',
      error: error.message
    });
  }
};

module.exports = {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
  getPopularMeals,
};