# 🍔 FoodOrder Backend API

Backend complet pour une application de commande de repas (Mini-UberEats) développée avec MERN Stack.

## 📋 Caractéristiques

- ✅ **6 Entités** : User, Restaurant, Category, Meal, Order, Review
- 🔐 **Authentification JWT** complète avec bcryptjs
- 👮 **Autorisation par rôles** (User, Admin)
- 🔗 **Relations complexes** entre entités (1-to-1, 1-to-Many, Many-to-Many)
- 📝 **CRUD complet** pour toutes les entités
- 🔍 **Recherche et filtrage** avancés
- 📦 **Pagination** sur toutes les listes
- ✔️ **Validation** des données avec express-validator
- 🎯 **API REST** bien structurée

## 🛠️ Technologies

- **Node.js** & **Express.js**
- **MongoDB** avec **Mongoose**
- **JWT** pour l'authentification
- **bcryptjs** pour le hachage des mots de passe
- **express-validator** pour la validation

## 📁 Structure du Projet

```
foodorder-backend/
├── controllers/          # Logique métier
│   ├── authController.js
│   ├── userController.js
│   ├── restaurantController.js
│   ├── categoryController.js
│   ├── mealController.js
│   ├── orderController.js
│   └── reviewController.js
├── models/              # Modèles Mongoose
│   ├── User.js
│   ├── Restaurant.js
│   ├── Category.js
│   ├── Meal.js
│   ├── Order.js
│   └── Review.js
├── routes/              # Routes Express
│   ├── auth.js
│   ├── users.js
│   ├── restaurants.js
│   ├── categories.js
│   ├── meals.js
│   ├── orders.js
│   └── reviews.js
├── middleware/          # Middlewares
│   ├── auth.js
│   └── validation.js
├── utils/              # Utilitaires
│   └── seeder.js
├── .env                # Variables d'environnement
├── server.js           # Point d'entrée
└── package.json
```

## 🚀 Installation

### 1. Cloner le projet et installer les dépendances

```bash
# Créer le dossier
mkdir foodorder-backend
cd foodorder-backend

# Initialiser npm (si package.json n'existe pas)
npm init -y

# Installer les dépendances
npm install express mongoose bcryptjs jsonwebtoken dotenv cors express-validator

# Installer nodemon (dev)
npm install --save-dev nodemon
```

### 2. Configuration

Créez un fichier `.env` à la racine :

```env
MONGODB_URI=mongodb://localhost:27017/foodorder
JWT_SECRET=votre_secret_jwt_changez_moi_en_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### 3. Démarrer MongoDB

```bash
# Si MongoDB est installé localement
mongod

# Ou utilisez MongoDB Atlas (cloud)
# Remplacez MONGODB_URI par votre connection string Atlas
```

### 4. Peupler la base de données (Seeder)

```bash
npm run seed
```

Cela créera :
- ✅ 1 Admin (admin@foodorder.com / admin123)
- ✅ 1 User (user@test.com / user123)
- ✅ 3 Restaurants
- ✅ 6 Catégories
- ✅ 9 Plats

### 5. Démarrer le serveur

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le serveur démarre sur `http://localhost:5000`

## 📡 Endpoints API

### 🔐 Authentication (`/api/auth`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| POST | `/register` | Inscription | Public |
| POST | `/login` | Connexion | Public |
| GET | `/me` | Profil utilisateur | Private |
| PUT | `/updatepassword` | Modifier mot de passe | Private |

### 👥 Users (`/api/users`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| GET | `/` | Liste utilisateurs | Admin |
| GET | `/:id` | Détails utilisateur | Admin |
| PUT | `/profile` | Modifier profil | Private |
| PUT | `/:id/role` | Changer rôle | Admin |
| DELETE | `/:id` | Supprimer utilisateur | Admin |

### 🏪 Restaurants (`/api/restaurants`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| GET | `/` | Liste restaurants | Public |
| GET | `/:id` | Détails restaurant | Public |
| POST | `/` | Créer restaurant | Admin |
| PUT | `/:id` | Modifier restaurant | Admin |
| DELETE | `/:id` | Supprimer restaurant | Admin |

**Paramètres de recherche** : `?search=pizza&cuisine=Italienne&sort=rating&page=1&limit=10`

### 📂 Categories (`/api/categories`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| GET | `/` | Liste catégories | Public |
| GET | `/:id` | Détails catégorie | Public |
| POST | `/` | Créer catégorie | Admin |
| PUT | `/:id` | Modifier catégorie | Admin |
| DELETE | `/:id` | Supprimer catégorie | Admin |

### 🍕 Meals (`/api/meals`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| GET | `/` | Liste plats | Public |
| GET | `/popular` | Plats populaires | Public |
| GET | `/:id` | Détails plat | Public |
| POST | `/` | Créer plat | Admin |
| PUT | `/:id` | Modifier plat | Admin |
| DELETE | `/:id` | Supprimer plat | Admin |

**Filtres** : `?restaurant=ID&category=ID&isVegetarian=true&minPrice=10&maxPrice=30&sort=price-asc`

### 📦 Orders (`/api/orders`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| POST | `/` | Créer commande | Private |
| GET | `/my-orders` | Mes commandes | Private |
| GET | `/admin/all` | Toutes commandes | Admin |
| GET | `/:id` | Détails commande | Private |
| PUT | `/:id/status` | Modifier statut | Admin |
| PUT | `/:id/cancel` | Annuler commande | Private |

### ⭐ Reviews (`/api/reviews`)

| Method | Endpoint | Description | Accès |
|--------|----------|-------------|-------|
| GET | `/` | Liste avis | Public |
| GET | `/:id` | Détails avis | Public |
| POST | `/` | Créer avis | Private |
| PUT | `/:id` | Modifier avis | Private |
| PUT | `/:id/helpful` | Marquer utile | Private |
| PUT | `/:id/response` | Répondre (admin) | Admin |
| DELETE | `/:id` | Supprimer avis | Private |

## 🔑 Authentification

Toutes les routes privées nécessitent un token JWT dans le header :

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Exemple de requête avec token

```javascript
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  },
  body: JSON.stringify({
    restaurant: '6543...',
    items: [...]
  })
});
```

## 📝 Exemples de Requêtes

### 1. Inscription

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+216 20 123 456"
}
```

### 2. Connexion

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Créer une commande

```bash
POST /api/orders
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "restaurant": "65432...",
  "items": [
    {
      "meal": "65433...",
      "quantity": 2
    }
  ],
  "deliveryAddress": {
    "street": "123 Rue de la Liberté",
    "city": "Tunis",
    "postalCode": "1000",
    "phone": "+216 20 123 456"
  },
  "payment": {
    "method": "cash"
  }
}
```

## 🗄️ Modèles de Données

### Relations entre Entités

```
User (1) ──────→ (Many) Order
User (1) ──────→ (Many) Review

Restaurant (1) ──────→ (Many) Category
Restaurant (1) ──────→ (Many) Meal
Restaurant (1) ──────→ (Many) Review

Category (1) ──────→ (Many) Meal

Order (1) ──────→ (Many) Meal [Many-to-Many]
Order (1) ──────→ (1) User
Order (1) ──────→ (1) Restaurant

Review (1) ──────→ (1) User
Review (1) ──────→ (1) Restaurant
Review (1) ──────→ (1) Order [Optional]
```

## 🧪 Tester l'API

### Avec cURL

```bash
# Inscription
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123"}'

# Connexion
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@foodorder.com","password":"admin123"}'

# Liste des restaurants
curl http://localhost:5000/api/restaurants
```

### Avec Postman

1. Importez la collection (créez un fichier `foodorder.postman_collection.json`)
2. Configurez l'environnement avec `{{baseUrl}} = http://localhost:5000`
3. Testez tous les endpoints

## 🔒 Sécurité

- ✅ Mots de passe hashés avec bcryptjs (10 rounds)
- ✅ Tokens JWT avec expiration
- ✅ Protection CORS
- ✅ Validation des données entrantes
- ✅ Autorisation par rôles
- ✅ Sanitization des entrées

## 📊 Statuts des Commandes

- `pending` : En attente de confirmation
- `confirmed` : Confirmée par le restaurant
- `preparing` : En préparation
- `ready` : Prête pour livraison
- `on-delivery` : En cours de livraison
- `delivered` : Livrée
- `cancelled` : Annulée

## 🎯 Fonctionnalités Avancées Possibles

- [ ] Upload d'images (Cloudinary/Multer)
- [ ] Notifications en temps réel (Socket.io)
- [ ] Système de paiement (Stripe)
- [ ] Tracking GPS des livreurs
- [ ] Emails de confirmation (Nodemailer)
- [ ] Rate limiting
- [ ] Cache Redis
- [ ] Tests unitaires (Jest)

## 🤝 Contribution

Ce projet est un mini-projet académique. N'hésitez pas à l'améliorer !

## 📄 Licence

MIT

---

**Développé avec ❤️ pour le projet MERN Stack**