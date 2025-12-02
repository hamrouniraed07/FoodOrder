const Review = require('../models/Review');
const Order = require('../models/Order');


const getAllReviews = async (req, res) => {
  try {
    const { restaurant, user, minRating, page = 1, limit = 10 } = req.query;

    let query = {};
    if (restaurant) query.restaurant = restaurant;
    if (user) query.user = user;
    if (minRating) query.rating = { $gte: parseInt(minRating) };

    const skip = (page - 1) * limit;

    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('user', 'name')
      .populate('restaurant', 'name');

    const total = await Review.countDocuments(query);

    res.status(200).json({
      success: true,
      count: reviews.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des avis',
      error: error.message
    });
  }
};


const getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('user', 'name')
      .populate('restaurant', 'name image')
      .populate('order');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de l\'avis',
      error: error.message
    });
  }
};


const createReview = async (req, res) => {
  try {
    const { restaurant, order, rating, comment, foodRating, deliveryRating, serviceRating } = req.body;

  
    const existingReview = await Review.findOne({
      user: req.user.id,
      restaurant
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà laissé un avis pour ce restaurant'
      });
    }

   
    if (order) {
      const orderData = await Order.findOne({
        _id: order,
        user: req.user.id,
        status: 'delivered'
      });

      if (!orderData) {
        return res.status(400).json({
          success: false,
          message: 'Commande non valide ou non livrée'
        });
      }
    }

    const review = await Review.create({
      user: req.user.id,
      restaurant,
      order,
      rating,
      comment,
      foodRating,
      deliveryRating,
      serviceRating,
      isVerified: order ? true : false
    });

    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name')
      .populate('restaurant', 'name');

    res.status(201).json({
      success: true,
      message: 'Avis créé avec succès',
      review: populatedReview
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà laissé un avis pour ce restaurant'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de l\'avis',
      error: error.message
    });
  }
};


const updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à modifier cet avis'
      });
    }

    review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('user', 'name')
     .populate('restaurant', 'name');

    res.status(200).json({
      success: true,
      message: 'Avis mis à jour avec succès',
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'avis',
      error: error.message
    });
  }
};


const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    // Vérifier que l'utilisateur est le propriétaire de l'avis ou admin
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à supprimer cet avis'
      });
    }

    await review.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Avis supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de l\'avis',
      error: error.message
    });
  }
};


const markAsHelpful = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpfulCount: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Merci pour votre retour',
      helpfulCount: review.helpfulCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur',
      error: error.message
    });
  }
};


const respondToReview = async (req, res) => {
  try {
    const { text } = req.body;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        response: {
          text,
          date: new Date()
        }
      },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Réponse ajoutée avec succès',
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'ajout de la réponse',
      error: error.message
    });
  }
};

module.exports = {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  markAsHelpful,
  respondToReview,
};