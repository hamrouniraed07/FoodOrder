const Category = require('../models/Category');
const Meal = require('../models/Meal');


const getAllCategories = async (req, res) => {
  try {
    const { restaurant } = req.query;
    
    let query = { isActive: true };
    if (restaurant) {
      query.restaurant = restaurant;
    }

    const categories = await Category.find(query)
      .sort({ order: 1, name: 1 })
      .populate('restaurant', 'name');

    res.status(200).json({
      success: true,
      count: categories.length,
      categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des catégories',
      error: error.message
    });
  }
};


const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)
      .populate('restaurant');

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Catégorie non trouvée'
      });
    }

    const meals = await Meal.find({ 
      category: req.params.id, 
      isAvailable: true 
    });

    res.status(200).json({
      success: true,
      category: {
        ...category.toObject(),
        meals
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de la catégorie',
      error: error.message
    });
  }
};

const createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);

    // Ajouter la catégorie au restaurant
    const Restaurant = require('../models/Restaurant');
    await Restaurant.findByIdAndUpdate(req.body.restaurant, {
      $push: { categories: category._id }
    });

    res.status(201).json({
      success: true,
      message: 'Catégorie créée avec succès',
      category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la catégorie',
      error: error.message
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Catégorie non trouvée'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Catégorie mise à jour avec succès',
      category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de la catégorie',
      error: error.message
    });
  }
};


const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Catégorie non trouvée'
      });
    }

    // Vérifier s'il y a des plats dans cette catégorie
    const mealsCount = await Meal.countDocuments({ category: req.params.id });
    
    if (mealsCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Impossible de supprimer : ${mealsCount} plat(s) utilisent cette catégorie`
      });
    }

    await category.deleteOne();

    const Restaurant = require('../models/Restaurant');
    await Restaurant.findByIdAndUpdate(category.restaurant, {
      $pull: { categories: category._id }
    });

    res.status(200).json({
      success: true,
      message: 'Catégorie supprimée avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de la catégorie',
      error: error.message
    });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};