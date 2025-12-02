// utils/seeder.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const Category = require('../models/Category');
const Meal = require('../models/Meal');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Supprimer les données existantes
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Category.deleteMany();
    await Meal.deleteMany();
    console.log('🗑️  Données supprimées');

    // Créer un admin et un utilisateur
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@foodorder.com',
      password: 'admin123',
      role: 'admin',
      phone: '+216 20 123 456'
    });

    const user = await User.create({
      name: 'User Test',
      email: 'user@test.com',
      password: 'user123',
      phone: '+216 20 654 321',
      address: {
        street: '123 Rue de la Liberté',
        city: 'Tunis',
        postalCode: '1000'
      }
    });

    console.log('👥 Utilisateurs créés');

    // Créer des restaurants
    const restaurant1 = await Restaurant.create({
      name: 'Pizza Napoli',
      description: 'Pizzeria italienne authentique avec des ingrédients frais',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      address: {
        street: '45 Avenue Habib Bourguiba',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 123 456',
      email: 'contact@pizzanapoli.tn',
      cuisine: ['Italienne', 'Pizza'],
      rating: 4.5,
      reviewCount: 125,
      deliveryTime: '30-40 min',
      deliveryFee: 5,
      minimumOrder: 15
    });

    const restaurant2 = await Restaurant.create({
      name: 'Le Gourmet Burger',
      description: 'Burgers artisanaux et frites maison',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
      address: {
        street: '12 Rue du Lac',
        city: 'Tunis',
        postalCode: '1053'
      },
      phone: '+216 71 234 567',
      cuisine: ['Fast-Food', 'Burger'],
      rating: 4.7,
      reviewCount: 89,
      deliveryTime: '25-35 min',
      deliveryFee: 4,
      minimumOrder: 12
    });

    const restaurant3 = await Restaurant.create({
      name: 'Couscous Royal',
      description: 'Cuisine tunisienne traditionnelle',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
      address: {
        street: '78 Avenue de Carthage',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 345 678',
      cuisine: ['Tunisienne'],
      rating: 4.8,
      reviewCount: 156,
      deliveryTime: '40-50 min',
      deliveryFee: 6,
      minimumOrder: 20
    });

    console.log('🍽️  Restaurants créés');

    // Créer des catégories pour Pizza Napoli
    const pizzaCat = await Category.create({
      name: 'Pizzas',
      description: 'Nos délicieuses pizzas italiennes',
      restaurant: restaurant1._id
    });

    const pastasCat = await Category.create({
      name: 'Pâtes',
      description: 'Pâtes fraîches maison',
      restaurant: restaurant1._id
    });

    // Catégories pour Le Gourmet Burger
    const burgersCat = await Category.create({
      name: 'Burgers',
      description: 'Burgers fait maison',
      restaurant: restaurant2._id
    });

    const sidesCat = await Category.create({
      name: 'Accompagnements',
      description: 'Frites et autres accompagnements',
      restaurant: restaurant2._id
    });

    // Catégories pour Couscous Royal
    const platsCat = await Category.create({
      name: 'Plats Principaux',
      description: 'Nos spécialités tunisiennes',
      restaurant: restaurant3._id
    });

    const entreesCat = await Category.create({
      name: 'Entrées',
      description: 'Entrées tunisiennes',
      restaurant: restaurant3._id
    });

    // Mettre à jour les restaurants avec leurs catégories
    await Restaurant.findByIdAndUpdate(restaurant1._id, {
      categories: [pizzaCat._id, pastasCat._id]
    });

    await Restaurant.findByIdAndUpdate(restaurant2._id, {
      categories: [burgersCat._id, sidesCat._id]
    });

    await Restaurant.findByIdAndUpdate(restaurant3._id, {
      categories: [platsCat._id, entreesCat._id]
    });

    console.log('📂 Catégories créées');

    // Créer des plats pour Pizza Napoli
    await Meal.create([
      {
        name: 'Pizza Margherita',
        description: 'Tomate, mozzarella, basilic frais',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002',
        price: 18,
        restaurant: restaurant1._id,
        category: pizzaCat._id,
        isVegetarian: true,
        isPopular: true,
        ingredients: ['Tomate', 'Mozzarella', 'Basilic', 'Huile d\'olive'],
        preparationTime: '15-20 min',
        rating: 4.6,
        soldCount: 234
      },
      {
        name: 'Pizza Quattro Stagioni',
        description: 'Tomate, mozzarella, jambon, champignons, artichauts, olives',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
        price: 24,
        restaurant: restaurant1._id,
        category: pizzaCat._id,
        ingredients: ['Tomate', 'Mozzarella', 'Jambon', 'Champignons', 'Artichauts', 'Olives'],
        preparationTime: '20-25 min',
        rating: 4.8,
        soldCount: 187
      },
      {
        name: 'Spaghetti Carbonara',
        description: 'Pâtes fraîches, œuf, parmesan, lardons',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9',
        price: 20,
        restaurant: restaurant1._id,
        category: pastasCat._id,
        ingredients: ['Spaghetti', 'Œuf', 'Parmesan', 'Lardons', 'Poivre noir'],
        preparationTime: '15-20 min',
        rating: 4.7,
        soldCount: 156
      }
    ]);

    // Créer des plats pour Le Gourmet Burger
    await Meal.create([
      {
        name: 'Classic Burger',
        description: 'Pain brioché, steak de bœuf 180g, cheddar, salade, tomate, oignons',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        price: 16,
        restaurant: restaurant2._id,
        category: burgersCat._id,
        isPopular: true,
        ingredients: ['Pain brioché', 'Bœuf 180g', 'Cheddar', 'Salade', 'Tomate', 'Oignons'],
        preparationTime: '15-20 min',
        rating: 4.8,
        soldCount: 312
      },
      {
        name: 'Veggie Burger',
        description: 'Pain complet, steak végétal, avocat, salade, tomate',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360',
        price: 15,
        restaurant: restaurant2._id,
        category: burgersCat._id,
        isVegetarian: true,
        isVegan: true,
        ingredients: ['Pain complet', 'Steak végétal', 'Avocat', 'Salade', 'Tomate'],
        preparationTime: '15-20 min',
        rating: 4.5,
        soldCount: 98
      },
      {
        name: 'Frites Maison',
        description: 'Pommes de terre fraîches coupées et frites',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f',
        price: 5,
        restaurant: restaurant2._id,
        category: sidesCat._id,
        isVegetarian: true,
        isVegan: true,
        preparationTime: '10-15 min',
        rating: 4.4,
        soldCount: 445
      }
    ]);

    // Créer des plats pour Couscous Royal
    await Meal.create([
      {
        name: 'Couscous Royal',
        description: 'Couscous complet avec agneau, poulet et merguez',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
        price: 28,
        restaurant: restaurant3._id,
        category: platsCat._id,
        isPopular: true,
        ingredients: ['Couscous', 'Agneau', 'Poulet', 'Merguez', 'Légumes'],
        preparationTime: '35-40 min',
        rating: 4.9,
        soldCount: 267
      },
      {
        name: 'Tajine Malsouka',
        description: 'Spécialité tunisienne aux œufs et viande hachée',
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41',
        price: 18,
        restaurant: restaurant3._id,
        category: platsCat._id,
        ingredients: ['Malsouka', 'Viande hachée', 'Œufs', 'Fromage', 'Épices'],
        preparationTime: '25-30 min',
        rating: 4.7,
        soldCount: 189
      },
      {
        name: 'Brik à l\'œuf',
        description: 'Feuille de brick croustillante avec œuf, thon et câpres',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0',
        price: 8,
        restaurant: restaurant3._id,
        category: entreesCat._id,
        ingredients: ['Brick', 'Œuf', 'Thon', 'Câpres', 'Persil'],
        preparationTime: '10-15 min',
        rating: 4.6,
        soldCount: 342
      }
    ]);

    console.log('🍕 Plats créés');

    console.log('\n✅ Seeding terminé avec succès!\n');
    console.log('📧 Admin: admin@foodorder.com / admin123');
    console.log('📧 User: user@test.com / user123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

seedDatabase();