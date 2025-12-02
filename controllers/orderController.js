const Order = require('../models/Order');
const Meal = require('../models/Meal');


const createOrder = async (req, res) => {
  try {
    const { restaurant, items, deliveryAddress, payment, notes } = req.body;

    // Valider que tous les items existent et sont disponibles
    const mealIds = items.map(item => item.meal);
    const meals = await Meal.find({ _id: { $in: mealIds }, isAvailable: true });

    if (meals.length !== items.length) {
      return res.status(400).json({
        success: false,
        message: 'Un ou plusieurs plats ne sont pas disponibles'
      });
    }

    
    let subtotal = 0;
    const orderItems = items.map(item => {
      const meal = meals.find(m => m._id.toString() === item.meal);
      const itemSubtotal = meal.price * item.quantity;
      subtotal += itemSubtotal;

      return {
        meal: meal._id,
        name: meal.name,
        quantity: item.quantity,
        price: meal.price,
        subtotal: itemSubtotal
      };
    });


    const Restaurant = require('../models/Restaurant');
    const restaurantData = await Restaurant.findById(restaurant);
    const deliveryFee = restaurantData.deliveryFee || 5;

    const tax = subtotal * 0.07; 
    const total = subtotal + deliveryFee + tax;

    // Créer la commande
    const order = await Order.create({
      user: req.user.id,
      restaurant,
      items: orderItems,
      deliveryAddress,
      payment: {
        method: payment.method || 'cash',
        status: 'pending'
      },
      pricing: {
        subtotal,
        deliveryFee,
        tax: parseFloat(tax.toFixed(2)),
        total: parseFloat(total.toFixed(2))
      },
      notes,
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60000) // 45 minutes
    });

  
    for (const item of orderItems) {
      await Meal.findByIdAndUpdate(item.meal, {
        $inc: { soldCount: item.quantity }
      });
    }

  
    const User = require('../models/User');
    await User.findByIdAndUpdate(req.user.id, {
      $push: { orders: order._id }
    });

    const populatedOrder = await Order.findById(order._id)
      .populate('restaurant', 'name image phone')
      .populate('items.meal', 'name image');

    res.status(201).json({
      success: true,
      message: 'Commande créée avec succès',
      order: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la commande',
      error: error.message
    });
  }
};


const getMyOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let query = { user: req.user.id };
    
    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('restaurant', 'name image')
      .populate('items.meal', 'name image');

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commandes',
      error: error.message
    });
  }
};


const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('restaurant', 'name image phone address')
      .populate('items.meal', 'name image description');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }


    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à accéder à cette commande'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de la commande',
      error: error.message
    });
  }
};


const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    order.status = status;

    if (note) {
      order.statusHistory.push({
        status,
        note,
        timestamp: new Date()
      });
    }

    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Statut de la commande mis à jour',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du statut',
      error: error.message
    });
  }
};


const cancelOrder = async (req, res) => {
  try {
    const { reason } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    // Vérifier que l'utilisateur peut annuler
    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé'
      });
    }

    if (['on-delivery', 'delivered'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: 'Impossible d\'annuler une commande en cours de livraison ou livrée'
      });
    }

    order.status = 'cancelled';
    order.cancellationReason = reason;
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Commande annulée avec succès',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'annulation de la commande',
      error: error.message
    });
  }
};


const getAllOrders = async (req, res) => {
  try {
    const { status, restaurant, page = 1, limit = 20 } = req.query;

    let query = {};
    
    if (status) query.status = status;
    if (restaurant) query.restaurant = restaurant;

    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('user', 'name email')
      .populate('restaurant', 'name')
      .populate('items.meal', 'name');

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commandes',
      error: error.message
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getAllOrders,
};