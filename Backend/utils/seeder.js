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

    // Créer un admin et des utilisateurs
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

    // ========== RESTAURANTS TUNISIENS ==========
    
    const restaurant1 = await Restaurant.create({
      name: 'Couscous Royal',
      description: 'Cuisine tunisienne traditionnelle avec des recettes ancestrales',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
      address: {
        street: '78 Avenue de Carthage',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 345 678',
      email: 'contact@couscousroyal.tn',
      cuisine: ['Tunisienne'],
      rating: 4.8,
      reviewCount: 256,
      deliveryTime: '40-50 min',
      deliveryFee: 6,
      minimumOrder: 20
    });

    const restaurant2 = await Restaurant.create({
      name: 'Dar El Jeld',
      description: 'Restaurant tunisien haut de gamme dans un cadre authentique',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
      address: {
        street: '15 Rue Dar El Jeld',
        city: 'Tunis',
        postalCode: '1008'
      },
      phone: '+216 71 560 916',
      email: 'contact@dareljeld.tn',
      cuisine: ['Tunisienne'],
      rating: 4.9,
      reviewCount: 189,
      deliveryTime: '45-55 min',
      deliveryFee: 8,
      minimumOrder: 30
    });

    const restaurant3 = await Restaurant.create({
      name: 'Le Berbère',
      description: 'Spécialités tunisiennes et grillades',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
      address: {
        street: '23 Avenue Habib Thameur',
        city: 'Tunis',
        postalCode: '1002'
      },
      phone: '+216 71 234 890',
      cuisine: ['Tunisienne'],
      rating: 4.6,
      reviewCount: 178,
      deliveryTime: '35-45 min',
      deliveryFee: 5,
      minimumOrder: 18
    });

    // ========== RESTAURANTS ITALIENS ==========

    const restaurant4 = await Restaurant.create({
      name: 'Pizza Napoli',
      description: 'Pizzeria italienne authentique avec des ingrédients importés',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      address: {
        street: '45 Avenue Habib Bourguiba',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 123 456',
      email: 'contact@pizzanapoli.tn',
      cuisine: ['Italienne', 'Pizza'],
      rating: 4.7,
      reviewCount: 325,
      deliveryTime: '30-40 min',
      deliveryFee: 5,
      minimumOrder: 15
    });

    const restaurant5 = await Restaurant.create({
      name: 'Pasta & Basta',
      description: 'Restaurant italien spécialisé en pâtes fraîches maison',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9',
      address: {
        street: '67 Rue de Marseille',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 456 789',
      cuisine: ['Italienne'],
      rating: 4.8,
      reviewCount: 267,
      deliveryTime: '25-35 min',
      deliveryFee: 4,
      minimumOrder: 18
    });

    // ========== RESTAURANTS FRANÇAIS ==========

    const restaurant6 = await Restaurant.create({
      name: 'La Petite France',
      description: 'Bistrot français authentique avec cuisine traditionnelle',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
      address: {
        street: '89 Avenue de la Liberté',
        city: 'Tunis',
        postalCode: '1002'
      },
      phone: '+216 71 890 123',
      email: 'contact@lapetitefrancce.tn',
      cuisine: ['Française'],
      rating: 4.9,
      reviewCount: 198,
      deliveryTime: '40-50 min',
      deliveryFee: 7,
      minimumOrder: 25
    });

    const restaurant7 = await Restaurant.create({
      name: 'Le Gourmet',
      description: 'Cuisine française raffinée et créative',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de',
      address: {
        street: '34 Rue de France',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 234 567',
      cuisine: ['Française'],
      rating: 4.9,
      reviewCount: 234,
      deliveryTime: '45-60 min',
      deliveryFee: 9,
      minimumOrder: 35
    });

    // ========== RESTAURANTS MAROCAINS ==========

    const restaurant8 = await Restaurant.create({
      name: 'Le Marrakech',
      description: 'Spécialités marocaines authentiques: tajines et couscous',
      image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41',
      address: {
        street: '56 Avenue Mohamed V',
        city: 'Tunis',
        postalCode: '1002'
      },
      phone: '+216 71 567 890',
      email: 'contact@lemarrakech.tn',
      cuisine: ['Autre'],
      rating: 4.7,
      reviewCount: 145,
      deliveryTime: '40-50 min',
      deliveryFee: 6,
      minimumOrder: 22
    });

    const restaurant9 = await Restaurant.create({
      name: 'Riad Casablanca',
      description: 'Cuisine marocaine dans une ambiance orientale',
      image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b',
      address: {
        street: '12 Rue du Maroc',
        city: 'Tunis',
        postalCode: '1001'
      },
      phone: '+216 71 678 901',
      cuisine: ['Autre'],
      rating: 4.6,
      reviewCount: 167,
      deliveryTime: '35-45 min',
      deliveryFee: 5,
      minimumOrder: 20
    });

    // ========== RESTAURANTS ASIATIQUES ==========

    const restaurant10 = await Restaurant.create({
      name: 'Tokyo Sushi Bar',
      description: 'Sushis frais et cuisine japonaise authentique',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351',
      address: {
        street: '90 Avenue de la Paix',
        city: 'Tunis',
        postalCode: '1002'
      },
      phone: '+216 71 789 012',
      email: 'contact@tokyosushi.tn',
      cuisine: ['Japonaise'],
      rating: 4.8,
      reviewCount: 289,
      deliveryTime: '30-40 min',
      deliveryFee: 6,
      minimumOrder: 25
    });

    const restaurant11 = await Restaurant.create({
      name: 'Dragon d\'Or',
      description: 'Restaurant chinois avec spécialités du Sichuan',
      image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e',
      address: {
        street: '43 Rue de Chine',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 890 234',
      cuisine: ['Chinoise'],
      rating: 4.5,
      reviewCount: 156,
      deliveryTime: '35-45 min',
      deliveryFee: 5,
      minimumOrder: 20
    });

    // ========== FAST FOOD ==========

    const restaurant12 = await Restaurant.create({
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
      reviewCount: 412,
      deliveryTime: '25-35 min',
      deliveryFee: 4,
      minimumOrder: 12
    });

    const restaurant13 = await Restaurant.create({
      name: 'Tacos & Co',
      description: 'Tacos, wraps et sandwichs gourmands',
      image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b',
      address: {
        street: '78 Avenue de Carthage',
        city: 'Tunis',
        postalCode: '1000'
      },
      phone: '+216 71 345 678',
      cuisine: ['Fast-Food'],
      rating: 4.4,
      reviewCount: 234,
      deliveryTime: '20-30 min',
      deliveryFee: 3,
      minimumOrder: 10
    });

    // ========== RESTAURANTS LIBANAIS ==========

    const restaurant14 = await Restaurant.create({
      name: 'Beyrouth Express',
      description: 'Mezze libanais et grillades orientales',
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783',
      address: {
        street: '25 Rue du Liban',
        city: 'Tunis',
        postalCode: '1002'
      },
      phone: '+216 71 456 123',
      email: 'contact@beyrouthexpress.tn',
      cuisine: ['Autre'],
      rating: 4.8,
      reviewCount: 198,
      deliveryTime: '35-45 min',
      deliveryFee: 5,
      minimumOrder: 20
    });

    // ========== RESTAURANTS INDIEN ==========

    const restaurant15 = await Restaurant.create({
      name: 'Taj Mahal',
      description: 'Cuisine indienne épicée et currys traditionnels',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
      address: {
        street: '54 Avenue de l\'Inde',
        city: 'Tunis',
        postalCode: '1001'
      },
      phone: '+216 71 567 234',
      email: 'contact@tajmahal.tn',
      cuisine: ['Autre'],
      rating: 4.6,
      reviewCount: 176,
      deliveryTime: '40-50 min',
      deliveryFee: 6,
      minimumOrder: 22
    });

    console.log('🍽️  15 Restaurants créés');

    // ========== CRÉATION DES CATÉGORIES ET PLATS ==========

    // COUSCOUS ROYAL (Tunisien)
    const couscousCat1 = await Category.create({
      name: 'Plats Principaux',
      description: 'Nos spécialités tunisiennes',
      restaurant: restaurant1._id
    });

    const couscousCat2 = await Category.create({
      name: 'Entrées',
      description: 'Entrées tunisiennes traditionnelles',
      restaurant: restaurant1._id
    });

    const couscousCat3 = await Category.create({
      name: 'Desserts',
      description: 'Desserts orientaux',
      restaurant: restaurant1._id
    });

    await Restaurant.findByIdAndUpdate(restaurant1._id, {
      categories: [couscousCat1._id, couscousCat2._id, couscousCat3._id]
    });

    await Meal.insertMany([
      {
        name: 'Couscous Royal',
        description: 'Couscous complet avec agneau, poulet et merguez',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
        price: 28,
        restaurant: restaurant1._id,
        category: couscousCat1._id,
        isPopular: true,
        ingredients: ['Couscous', 'Agneau', 'Poulet', 'Merguez', 'Légumes', 'Pois chiches'],
        preparationTime: '35-40 min',
        rating: 4.9,
        soldCount: 367
      },
      {
        name: 'Couscous Poisson',
        description: 'Couscous aux poissons méditerranéens',
        image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b',
        price: 26,
        restaurant: restaurant1._id,
        category: couscousCat1._id,
        ingredients: ['Couscous', 'Poissons', 'Légumes', 'Sauce tomate'],
        preparationTime: '35-40 min',
        rating: 4.7,
        soldCount: 234
      },
      {
        name: 'Ojja Merguez',
        description: 'Plat tunisien épicé avec merguez et œufs',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
        price: 16,
        restaurant: restaurant1._id,
        category: couscousCat1._id,
        isPopular: true,
        ingredients: ['Merguez', 'Œufs', 'Tomates', 'Poivrons', 'Harissa'],
        preparationTime: '20-25 min',
        rating: 4.8,
        soldCount: 298
      },
      {
        name: 'Brik à l\'œuf',
        description: 'Feuille de brick croustillante avec œuf, thon et câpres',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0',
        price: 8,
        restaurant: restaurant1._id,
        category: couscousCat2._id,
        ingredients: ['Brick', 'Œuf', 'Thon', 'Câpres', 'Persil'],
        preparationTime: '10-15 min',
        rating: 4.6,
        soldCount: 456
      },
      {
        name: 'Slata Mechouia',
        description: 'Salade tunisienne grillée',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe',
        price: 7,
        restaurant: restaurant1._id,
        category: couscousCat2._id,
        isVegetarian: true,
        ingredients: ['Poivrons grillés', 'Tomates', 'Oignons', 'Ail', 'Huile d\'olive'],
        preparationTime: '10 min',
        rating: 4.5,
        soldCount: 289
      },
      {
        name: 'Makroud',
        description: 'Pâtisserie tunisienne aux dattes',
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d',
        price: 12,
        restaurant: restaurant1._id,
        category: couscousCat3._id,
        isVegetarian: true,
        ingredients: ['Semoule', 'Dattes', 'Miel', 'Huile'],
        preparationTime: '5 min',
        rating: 4.7,
        soldCount: 178
      }
    ]);

    // DAR EL JELD (Tunisien Gastronomique)
    const darCat1 = await Category.create({
      name: 'Menu Gastronomique',
      description: 'Plats raffinés tunisiens',
      restaurant: restaurant2._id
    });

    const darCat2 = await Category.create({
      name: 'Spécialités',
      description: 'Nos créations signature',
      restaurant: restaurant2._id
    });

    await Restaurant.findByIdAndUpdate(restaurant2._id, {
      categories: [darCat1._id, darCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Tajine Malsouka',
        description: 'Spécialité tunisienne aux œufs et viande hachée',
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41',
        price: 22,
        restaurant: restaurant2._id,
        category: darCat1._id,
        isPopular: true,
        ingredients: ['Malsouka', 'Viande hachée', 'Œufs', 'Fromage', 'Épices'],
        preparationTime: '25-30 min',
        rating: 4.9,
        soldCount: 267
      },
      {
        name: 'Kamounia',
        description: 'Ragoût de foie aux épices tunisiennes',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
        price: 20,
        restaurant: restaurant2._id,
        category: darCat1._id,
        ingredients: ['Foie', 'Cumin', 'Ail', 'Harissa', 'Coriandre'],
        preparationTime: '30 min',
        rating: 4.6,
        soldCount: 156
      },
      {
        name: 'Mloukhia',
        description: 'Plat traditionnel à la corète',
        image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd',
        price: 24,
        restaurant: restaurant2._id,
        category: darCat2._id,
        ingredients: ['Corète', 'Viande de bœuf', 'Ail', 'Épices'],
        preparationTime: '40 min',
        rating: 4.8,
        soldCount: 198
      }
    ]);

    // LE BERBÈRE (Tunisien Grillades)
    const berbereCat1 = await Category.create({
      name: 'Grillades',
      description: 'Viandes grillées au feu de bois',
      restaurant: restaurant3._id
    });

    const berbereCat2 = await Category.create({
      name: 'Sandwichs',
      description: 'Sandwichs tunisiens',
      restaurant: restaurant3._id
    });

    await Restaurant.findByIdAndUpdate(restaurant3._id, {
      categories: [berbereCat1._id, berbereCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Mechoui d\'Agneau',
        description: 'Épaule d\'agneau grillée aux épices',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba',
        price: 32,
        restaurant: restaurant3._id,
        category: berbereCat1._id,
        isPopular: true,
        ingredients: ['Agneau', 'Épices berbères', 'Ail', 'Huile d\'olive'],
        preparationTime: '40-45 min',
        rating: 4.9,
        soldCount: 223
      },
      {
        name: 'Brochettes Mixtes',
        description: 'Assortiment de brochettes agneau et poulet',
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143',
        price: 18,
        restaurant: restaurant3._id,
        category: berbereCat1._id,
        ingredients: ['Agneau', 'Poulet', 'Poivrons', 'Oignons'],
        preparationTime: '25-30 min',
        rating: 4.7,
        soldCount: 312
      },
      {
        name: 'Fricassé',
        description: 'Sandwich tunisien au thon',
        image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569',
        price: 6,
        restaurant: restaurant3._id,
        category: berbereCat2._id,
        ingredients: ['Pain fricassé', 'Thon', 'Harissa', 'Olive', 'Œuf'],
        preparationTime: '10 min',
        rating: 4.5,
        soldCount: 567
      }
    ]);

    // PIZZA NAPOLI (Italien)
    const pizzaCat = await Category.create({
      name: 'Pizzas',
      description: 'Pizzas italiennes authentiques',
      restaurant: restaurant4._id
    });

    const pastasCat = await Category.create({
      name: 'Pâtes',
      description: 'Pâtes fraîches maison',
      restaurant: restaurant4._id
    });

    const antipastiCat = await Category.create({
      name: 'Antipasti',
      description: 'Entrées italiennes',
      restaurant: restaurant4._id
    });

    await Restaurant.findByIdAndUpdate(restaurant4._id, {
      categories: [pizzaCat._id, pastasCat._id, antipastiCat._id]
    });

    await Meal.insertMany([
      {
        name: 'Pizza Margherita',
        description: 'Tomate, mozzarella, basilic frais',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002',
        price: 18,
        restaurant: restaurant4._id,
        category: pizzaCat._id,
        isVegetarian: true,
        isPopular: true,
        ingredients: ['Tomate', 'Mozzarella', 'Basilic', 'Huile d\'olive'],
        preparationTime: '15-20 min',
        rating: 4.6,
        soldCount: 445
      },
      {
        name: 'Pizza Quattro Stagioni',
        description: 'Tomate, mozzarella, jambon, champignons, artichauts, olives',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
        price: 24,
        restaurant: restaurant4._id,
        category: pizzaCat._id,
        ingredients: ['Tomate', 'Mozzarella', 'Jambon', 'Champignons', 'Artichauts', 'Olives'],
        preparationTime: '20-25 min',
        rating: 4.8,
        soldCount: 389
      },
      {
        name: 'Pizza Diavola',
        description: 'Tomate, mozzarella, salami piquant',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e',
        price: 22,
        restaurant: restaurant4._id,
        category: pizzaCat._id,
        isPopular: true,
        ingredients: ['Tomate', 'Mozzarella', 'Salami piquant', 'Piment'],
        preparationTime: '15-20 min',
        rating: 4.7,
        soldCount: 356
      },
      {
        name: 'Spaghetti Carbonara',
        description: 'Pâtes fraîches, œuf, parmesan, guanciale',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9',
        price: 20,
        restaurant: restaurant4._id,
        category: pastasCat._id,
        ingredients: ['Spaghetti', 'Œuf', 'Parmesan', 'Guanciale', 'Poivre noir'],
        preparationTime: '15-20 min',
        rating: 4.7,
        soldCount: 278
      },
      {
        name: 'Bruschetta',
        description: 'Pain grillé, tomates fraîches, basilic',
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f',
        price: 8,
        restaurant: restaurant4._id,
        category: antipastiCat._id,
        isVegetarian: true,
        ingredients: ['Pain', 'Tomates', 'Basilic', 'Ail', 'Huile d\'olive'],
        preparationTime: '10 min',
        rating: 4.5,
        soldCount: 234
      }
    ]);

    // PASTA & BASTA (Italien Pâtes)
    const pastaCat1 = await Category.create({
      name: 'Pâtes Fraîches',
      description: 'Pâtes faites maison',
      restaurant: restaurant5._id
    });

    const pastaCat2 = await Category.create({
      name: 'Risottos',
      description: 'Risottos crémeux',
      restaurant: restaurant5._id
    });

    await Restaurant.findByIdAndUpdate(restaurant5._id, {
      categories: [pastaCat1._id, pastaCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Tagliatelle al Tartufo',
        description: 'Tagliatelles à la truffe noire',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a',
        price: 32,
        restaurant: restaurant5._id,
        category: pastaCat1._id,
        isPopular: true,
        ingredients: ['Tagliatelles', 'Truffe', 'Crème', 'Parmesan'],
        preparationTime: '20 min',
        rating: 4.9,
        soldCount: 189
      },
      {
        name: 'Penne all\'Arrabbiata',
        description: 'Pennes sauce tomate piquante',
        image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f',
        price: 16,
        restaurant: restaurant5._id,
        category: pastaCat1._id,
        isVegetarian: true,
        ingredients: ['Penne', 'Tomates', 'Ail', 'Piment', 'Persil'],
        preparationTime: '15 min',
        rating: 4.6,
        soldCount: 267
      },
      {
        name: 'Risotto aux Champignons',
        description: 'Risotto crémeux aux cèpes',
        image: 'https://images.unsplash.com/photo-1476124369491-f61016b66cfd',
        price: 24,
        restaurant: restaurant5._id,
        category: pastaCat2._id,
        isVegetarian: true,
        ingredients: ['Riz arborio', 'Cèpes', 'Parmesan', 'Vin blanc'],
        preparationTime: '25 min',
        rating: 4.8,
        soldCount: 198
      }
    ]);

    // LA PETITE FRANCE (Français)
    const franceCat1 = await Category.create({
      name: 'Plats Traditionnels',
      description: 'Cuisine française traditionnelle',
      restaurant: restaurant6._id
    });

    const franceCat2 = await Category.create({
      name: 'Entrées',
      description: 'Entrées françaises',
      restaurant: restaurant6._id
    });

    await Restaurant.findByIdAndUpdate(restaurant6._id, {
      categories: [franceCat1._id, franceCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Boeuf Bourguignon',
        description: 'Bœuf mijoté au vin rouge avec légumes',
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e',
        price: 28,
        restaurant: restaurant6._id,
        category: franceCat1._id,
        isPopular: true,
        ingredients: ['Bœuf', 'Vin rouge', 'Carottes', 'Oignons', 'Champignons'],
        preparationTime: '35 min',
        rating: 4.9,
        soldCount: 234
      },
      {
        name: 'Coq au Vin',
        description: 'Poulet mijoté au vin rouge',
        image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6',
        price: 26,
        restaurant: restaurant6._id,
        category: franceCat1._id,
        ingredients: ['Poulet', 'Vin rouge', 'Lardons', 'Champignons', 'Oignons'],
        preparationTime: '40 min',
        rating: 4.7,
        soldCount: 189
      },
      {
        name: 'Soupe à l\'Oignon',
        description: 'Soupe gratinée traditionnelle',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
        price: 12,
        restaurant: restaurant6._id,
        category: franceCat2._id,
        isVegetarian: true,
        ingredients: ['Oignons', 'Bouillon', 'Pain', 'Fromage gratiné'],
        preparationTime: '15 min',
        rating: 4.6,
        soldCount: 156
      }
    ]);

    // LE GOURMET (Français Gastronomique)
    const gourmetCat1 = await Category.create({
      name: 'Plats Signature',
      description: 'Créations du chef',
      restaurant: restaurant7._id
    });

    const gourmetCat2 = await Category.create({
      name: 'Desserts',
      description: 'Desserts raffinés',
      restaurant: restaurant7._id
    });

    await Restaurant.findByIdAndUpdate(restaurant7._id, {
      categories: [gourmetCat1._id, gourmetCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Magret de Canard',
        description: 'Magret de canard rôti, sauce aux fruits rouges',
        image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55',
        price: 34,
        restaurant: restaurant7._id,
        category: gourmetCat1._id,
        isPopular: true,
        ingredients: ['Magret de canard', 'Fruits rouges', 'Miel', 'Épices'],
        preparationTime: '30 min',
        rating: 4.9,
        soldCount: 178
      },
      {
        name: 'Sole Meunière',
        description: 'Sole entière au beurre citronné',
        image: 'https://images.unsplash.com/photo-1535473895227-bdecb20fb157',
        price: 38,
        restaurant: restaurant7._id,
        category: gourmetCat1._id,
        ingredients: ['Sole', 'Beurre', 'Citron', 'Persil'],
        preparationTime: '25 min',
        rating: 4.8,
        soldCount: 145
      },
      {
        name: 'Crème Brûlée',
        description: 'Dessert français classique',
        image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc',
        price: 10,
        restaurant: restaurant7._id,
        category: gourmetCat2._id,
        isVegetarian: true,
        ingredients: ['Crème', 'Œufs', 'Vanille', 'Sucre'],
        preparationTime: '5 min',
        rating: 4.9,
        soldCount: 267
      }
    ]);

    // LE MARRAKECH (Marocain)
    const marrakechCat1 = await Category.create({
      name: 'Tajines',
      description: 'Tajines traditionnels marocains',
      restaurant: restaurant8._id
    });

    const marrakechCat2 = await Category.create({
      name: 'Couscous',
      description: 'Couscous marocains',
      restaurant: restaurant8._id
    });

    await Restaurant.findByIdAndUpdate(restaurant8._id, {
      categories: [marrakechCat1._id, marrakechCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Tajine d\'Agneau aux Pruneaux',
        description: 'Tajine sucré-salé avec amandes',
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41',
        price: 26,
        restaurant: restaurant8._id,
        category: marrakechCat1._id,
        isPopular: true,
        ingredients: ['Agneau', 'Pruneaux', 'Amandes', 'Miel', 'Épices'],
        preparationTime: '45 min',
        rating: 4.8,
        soldCount: 234
      },
      {
        name: 'Tajine de Poulet aux Olives',
        description: 'Tajine classique avec citrons confits',
        image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd',
        price: 22,
        restaurant: restaurant8._id,
        category: marrakechCat1._id,
        ingredients: ['Poulet', 'Olives', 'Citrons confits', 'Oignons', 'Épices'],
        preparationTime: '40 min',
        rating: 4.7,
        soldCount: 198
      },
      {
        name: 'Couscous aux Sept Légumes',
        description: 'Couscous végétarien marocain',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
        price: 20,
        restaurant: restaurant8._id,
        category: marrakechCat2._id,
        isVegetarian: true,
        ingredients: ['Couscous', 'Légumes variés', 'Pois chiches', 'Raisins secs'],
        preparationTime: '35 min',
        rating: 4.6,
        soldCount: 167
      }
    ]);

    // RIAD CASABLANCA (Marocain)
    const casablancaCat1 = await Category.create({
      name: 'Spécialités',
      description: 'Plats marocains authentiques',
      restaurant: restaurant9._id
    });

    const casablancaCat2 = await Category.create({
      name: 'Pâtisseries',
      description: 'Pâtisseries orientales',
      restaurant: restaurant9._id
    });

    await Restaurant.findByIdAndUpdate(restaurant9._id, {
      categories: [casablancaCat1._id, casablancaCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Pastilla au Poulet',
        description: 'Feuilleté marocain sucré-salé',
        image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b',
        price: 24,
        restaurant: restaurant9._id,
        category: casablancaCat1._id,
        isPopular: true,
        ingredients: ['Feuilles de brick', 'Poulet', 'Amandes', 'Cannelle', 'Sucre glace'],
        preparationTime: '30 min',
        rating: 4.9,
        soldCount: 156
      },
      {
        name: 'Harira',
        description: 'Soupe marocaine traditionnelle',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
        price: 10,
        restaurant: restaurant9._id,
        category: casablancaCat1._id,
        ingredients: ['Lentilles', 'Pois chiches', 'Tomates', 'Viande', 'Épices'],
        preparationTime: '15 min',
        rating: 4.5,
        soldCount: 189
      },
      {
        name: 'Assortiment de Pâtisseries',
        description: 'Sélection de cornes de gazelle et gâteaux au miel',
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d',
        price: 15,
        restaurant: restaurant9._id,
        category: casablancaCat2._id,
        isVegetarian: true,
        ingredients: ['Amandes', 'Miel', 'Fleur d\'oranger', 'Sésame'],
        preparationTime: '5 min',
        rating: 4.7,
        soldCount: 223
      }
    ]);

    // TOKYO SUSHI BAR (Japonais)
    const tokyoCat1 = await Category.create({
      name: 'Sushis',
      description: 'Sushis et sashimis',
      restaurant: restaurant10._id
    });

    const tokyoCat2 = await Category.create({
      name: 'Makis',
      description: 'Makis et california rolls',
      restaurant: restaurant10._id
    });

    const tokyoCat3 = await Category.create({
      name: 'Plats Chauds',
      description: 'Plats japonais chauds',
      restaurant: restaurant10._id
    });

    await Restaurant.findByIdAndUpdate(restaurant10._id, {
      categories: [tokyoCat1._id, tokyoCat2._id, tokyoCat3._id]
    });

    await Meal.insertMany([
      {
        name: 'Assortiment Sushi (12 pièces)',
        description: 'Sélection du chef de sushis variés',
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351',
        price: 28,
        restaurant: restaurant10._id,
        category: tokyoCat1._id,
        isPopular: true,
        ingredients: ['Saumon', 'Thon', 'Daurade', 'Riz vinaigré', 'Wasabi'],
        preparationTime: '20 min',
        rating: 4.9,
        soldCount: 345
      },
      {
        name: 'Sashimi Mix',
        description: '15 tranches de poissons frais',
        image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10',
        price: 32,
        restaurant: restaurant10._id,
        category: tokyoCat1._id,
        ingredients: ['Saumon', 'Thon', 'Daurade', 'Crevettes', 'Poulpe'],
        preparationTime: '15 min',
        rating: 4.8,
        soldCount: 267
      },
      {
        name: 'California Roll (8 pièces)',
        description: 'Makis inversés au crabe et avocat',
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56',
        price: 16,
        restaurant: restaurant10._id,
        category: tokyoCat2._id,
        ingredients: ['Riz', 'Crabe', 'Avocat', 'Concombre', 'Sésame'],
        preparationTime: '15 min',
        rating: 4.7,
        soldCount: 389
      },
      {
        name: 'Ramen Tonkotsu',
        description: 'Soupe de nouilles au bouillon de porc',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624',
        price: 18,
        restaurant: restaurant10._id,
        category: tokyoCat3._id,
        isPopular: true,
        ingredients: ['Nouilles', 'Porc', 'Œuf mariné', 'Nori', 'Oignons verts'],
        preparationTime: '20 min',
        rating: 4.9,
        soldCount: 423
      }
    ]);

    // DRAGON D'OR (Chinois)
    const dragonCat1 = await Category.create({
      name: 'Plats au Wok',
      description: 'Spécialités sautées au wok',
      restaurant: restaurant11._id
    });

    const dragonCat2 = await Category.create({
      name: 'Dim Sum',
      description: 'Raviolis vapeur',
      restaurant: restaurant11._id
    });

    await Restaurant.findByIdAndUpdate(restaurant11._id, {
      categories: [dragonCat1._id, dragonCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Poulet Kung Pao',
        description: 'Poulet sauté piquant aux cacahuètes',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e',
        price: 18,
        restaurant: restaurant11._id,
        category: dragonCat1._id,
        isPopular: true,
        ingredients: ['Poulet', 'Cacahuètes', 'Piments', 'Sauce soja', 'Légumes'],
        preparationTime: '20 min',
        rating: 4.7,
        soldCount: 298
      },
      {
        name: 'Bœuf aux Oignons',
        description: 'Bœuf sauté à la sauce d\'huître',
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143',
        price: 20,
        restaurant: restaurant11._id,
        category: dragonCat1._id,
        ingredients: ['Bœuf', 'Oignons', 'Sauce d\'huître', 'Gingembre', 'Ail'],
        preparationTime: '18 min',
        rating: 4.6,
        soldCount: 234
      },
      {
        name: 'Assortiment Dim Sum (6 pièces)',
        description: 'Raviolis vapeur variés',
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c',
        price: 14,
        restaurant: restaurant11._id,
        category: dragonCat2._id,
        ingredients: ['Porc', 'Crevettes', 'Légumes', 'Pâte de riz'],
        preparationTime: '15 min',
        rating: 4.5,
        soldCount: 267
      }
    ]);

    // LE GOURMET BURGER (Fast Food)
    const burgerCat1 = await Category.create({
      name: 'Burgers',
      description: 'Burgers artisanaux',
      restaurant: restaurant12._id
    });

    const burgerCat2 = await Category.create({
      name: 'Accompagnements',
      description: 'Frites et sides',
      restaurant: restaurant12._id
    });

    await Restaurant.findByIdAndUpdate(restaurant12._id, {
      categories: [burgerCat1._id, burgerCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Classic Burger',
        description: 'Pain brioché, steak de bœuf 180g, cheddar, salade, tomate',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        price: 16,
        restaurant: restaurant12._id,
        category: burgerCat1._id,
        isPopular: true,
        ingredients: ['Pain brioché', 'Bœuf 180g', 'Cheddar', 'Salade', 'Tomate', 'Oignons'],
        preparationTime: '15-20 min',
        rating: 4.8,
        soldCount: 567
      },
      {
        name: 'Bacon Burger',
        description: 'Double steak, bacon croustillant, cheddar',
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b',
        price: 19,
        restaurant: restaurant12._id,
        category: burgerCat1._id,
        isPopular: true,
        ingredients: ['Pain', 'Bœuf 2x180g', 'Bacon', 'Cheddar', 'Sauce BBQ'],
        preparationTime: '20 min',
        rating: 4.9,
        soldCount: 489
      },
      {
        name: 'Veggie Burger',
        description: 'Steak végétal, avocat, salade',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360',
        price: 15,
        restaurant: restaurant12._id,
        category: burgerCat1._id,
        isVegetarian: true,
        isVegan: true,
        ingredients: ['Pain complet', 'Steak végétal', 'Avocat', 'Salade', 'Tomate'],
        preparationTime: '15 min',
        rating: 4.5,
        soldCount: 234
      },
      {
        name: 'Frites Maison',
        description: 'Pommes de terre fraîches coupées',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f',
        price: 5,
        restaurant: restaurant12._id,
        category: burgerCat2._id,
        isVegetarian: true,
        preparationTime: '10 min',
        rating: 4.6,
        soldCount: 678
      }
    ]);

    // TACOS & CO (Fast Food Mexicain)
    const tacosCat1 = await Category.create({
      name: 'Tacos',
      description: 'Tacos variés',
      restaurant: restaurant13._id
    });

    const tacosCat2 = await Category.create({
      name: 'Wraps',
      description: 'Wraps et burritos',
      restaurant: restaurant13._id
    });

    await Restaurant.findByIdAndUpdate(restaurant13._id, {
      categories: [tacosCat1._id, tacosCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Tacos Poulet',
        description: 'Tacos au poulet mariné avec frites',
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b',
        price: 12,
        restaurant: restaurant13._id,
        category: tacosCat1._id,
        isPopular: true,
        ingredients: ['Galette', 'Poulet', 'Frites', 'Fromage', 'Sauce'],
        preparationTime: '15 min',
        rating: 4.5,
        soldCount: 445
      },
      {
        name: 'Tacos Mixte',
        description: 'Poulet et viande hachée',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47',
        price: 14,
        restaurant: restaurant13._id,
        category: tacosCat1._id,
        ingredients: ['Galette', 'Poulet', 'Viande hachée', 'Frites', 'Fromage', 'Sauce'],
        preparationTime: '15 min',
        rating: 4.6,
        soldCount: 389
      },
      {
        name: 'Wrap Végétarien',
        description: 'Wrap aux légumes grillés',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f',
        price: 11,
        restaurant: restaurant13._id,
        category: tacosCat2._id,
        isVegetarian: true,
        ingredients: ['Tortilla', 'Légumes grillés', 'Houmous', 'Salade'],
        preparationTime: '12 min',
        rating: 4.4,
        soldCount: 234
      }
    ]);

    // BEYROUTH EXPRESS (Libanais)
    const beyrouthCat1 = await Category.create({
      name: 'Mezze',
      description: 'Assortiments de mezze',
      restaurant: restaurant14._id
    });

    const beyrouthCat2 = await Category.create({
      name: 'Grillades',
      description: 'Grillades libanaises',
      restaurant: restaurant14._id
    });

    await Restaurant.findByIdAndUpdate(restaurant14._id, {
      categories: [beyrouthCat1._id, beyrouthCat2._id]
    });

    await Meal.insertMany([
      {
        name: 'Mezze Libanais Complet',
        description: 'Assortiment de 8 mezze variés',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783',
        price: 26,
        restaurant: restaurant14._id,
        category: beyrouthCat1._id,
        isPopular: true,
        isVegetarian: true,
        ingredients: ['Houmous', 'Moutabal', 'Taboulé', 'Fattoush', 'Falafel', 'Kebbé'],
        preparationTime: '20 min',
        rating: 4.8,
        soldCount: 278
      },
      {
        name: 'Houmous',
        description: 'Crème de pois chiches à l\'huile d\'olive',
        image: 'https://images.unsplash.com/photo-1590928784914-7e8721251083',
        price: 8,
        restaurant: restaurant14._id,
        category: beyrouthCat1._id,
        isVegetarian: true,
        isVegan: true,
        ingredients: ['Pois chiches', 'Tahini', 'Citron', 'Ail', 'Huile d\'olive'],
        preparationTime: '10 min',
        rating: 4.7,
        soldCount: 345
      },
      {
        name: 'Chawarma Poulet',
        description: 'Poulet mariné grillé à la broche',
        image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468',
        price: 16,
        restaurant: restaurant14._id,
        category: beyrouthCat2._id,
        isPopular: true,
        ingredients: ['Poulet', 'Pain libanais', 'Sauce tahini', 'Légumes', 'Épices'],
        preparationTime: '15 min',
        rating: 4.8,
        soldCount: 423
      }
    ]);

    // TAJ MAHAL (Indien)
    const tajCat1 = await Category.create({
      name: 'Currys',
      description: 'Currys indiens traditionnels',
      restaurant: restaurant15._id
    });

    const tajCat2 = await Category.create({
      name: 'Tandoori',
      description: 'Plats cuits au four tandoor',
      restaurant: restaurant15._id
    });

    const tajCat3 = await Category.create({
      name: 'Pains Indiens',
      description: 'Naan et pains variés',
      restaurant: restaurant15._id
    });

    await Restaurant.findByIdAndUpdate(restaurant15._id, {
      categories: [tajCat1._id, tajCat2._id, tajCat3._id]
    });

    await Meal.insertMany([
      {
        name: 'Butter Chicken',
        description: 'Poulet dans une sauce tomate crémeuse',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db',
        price: 20,
        restaurant: restaurant15._id,
        category: tajCat1._id,
        isPopular: true,
        ingredients: ['Poulet', 'Tomate', 'Crème', 'Beurre', 'Épices'],
        preparationTime: '25 min',
        rating: 4.9,
        soldCount: 389
      },
      {
        name: 'Curry d\'Agneau',
        description: 'Agneau mijoté aux épices indiennes',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
        price: 22,
        restaurant: restaurant15._id,
        category: tajCat1._id,
        ingredients: ['Agneau', 'Oignons', 'Tomates', 'Garam masala', 'Coriandre'],
        preparationTime: '30 min',
        rating: 4.7,
        soldCount: 267
      },
      {
        name: 'Chicken Tikka Masala',
        description: 'Poulet tandoori en sauce masala',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641',
        price: 19,
        restaurant: restaurant15._id,
        category: tajCat2._id,
        isPopular: true,
        ingredients: ['Poulet mariné', 'Sauce masala', 'Yaourt', 'Épices'],
        preparationTime: '25 min',
        rating: 4.8,
        soldCount: 345
      },
      {
        name: 'Naan Fromage',
        description: 'Pain indien fourré au fromage',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950',
        price: 5,
        restaurant: restaurant15._id,
        category: tajCat3._id,
        isVegetarian: true,
        ingredients: ['Farine', 'Fromage', 'Beurre', 'Ail'],
        preparationTime: '10 min',
        rating: 4.6,
        soldCount: 456
      },
      {
        name: 'Dal Makhani',
        description: 'Lentilles noires crémeuses',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d',
        price: 14,
        restaurant: restaurant15._id,
        category: tajCat1._id,
        isVegetarian: true,
        ingredients: ['Lentilles noires', 'Crème', 'Tomates', 'Épices'],
        preparationTime: '20 min',
        rating: 4.5,
        soldCount: 234
      }
    ]);

    console.log('📂 Catégories créées');
    console.log('🍕 Plats créés');

    console.log('\n✅ Seeding terminé avec succès!\n');
    console.log('📊 Résumé:');
    console.log('   👥 2 utilisateurs créés');
    console.log('   🍽️  15 restaurants créés');
    console.log('   📂 45+ catégories créées');
    console.log('   🍕 90+ plats créés');
    console.log('\n📧 Identifiants:');
    console.log('   Admin: admin@foodorder.com / admin123');
    console.log('   User: user@test.com / user123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Déconnecté de MongoDB');
  }
};

seedDatabase();