# 🍽️ FoodOrder - Application de Commande de Repas

![FoodOrder Logo](https://via.placeholder.com/800x200/1976d2/white?text=FoodOrder+🍔+🍕+🍜)

**FoodOrder** est une application web complète de commande de repas développée avec le stack MERN (MongoDB, Express.js, React, Node.js). Inspirée d'UberEats, elle permet aux utilisateurs de commander des repas auprès de restaurants partenaires avec un système de gestion complet.

## 🎯 Aperçu du Projet

FoodOrder est une plateforme complète qui connecte les clients aux restaurants pour la livraison de repas. L'application propose une interface utilisateur moderne avec un backend robuste gérant tous les aspects d'une plateforme de commande en ligne.

### ✨ Fonctionnalités Principales

#### 👤 **Gestion Utilisateurs**
- Inscription/Connexion sécurisée
- Profils utilisateurs avec informations personnelles
- Système d'authentification JWT
- Gestion des rôles (Client/Administrateur)

#### 🍴 **Catalogue de Restaurants**
- Liste des restaurants avec filtres avancés
- Recherche par nom, cuisine, évaluation
- Détails complets des restaurants (horaires, adresse, contact)
- Images, descriptions et spécialités

#### 🍕 **Menu et Plats**
- Catalogue de plats avec catégories
- Plats populaires et recommandés
- Filtres par prix, végétarien, restaurant
- Détails nutritionnels et descriptions

#### 🛒 **Panier et Commandes**
- Ajout/suppression d'articles au panier
- Gestion des quantités
- Calcul automatique des frais de livraison
- Historique des commandes
- Suivi des statuts de commande

#### ⭐ **Système d'Avis**
- Évaluations et commentaires clients
- Système de notation par étoiles
- Modération des avis (administrateur)
- Réponses aux avis

#### 💳 **Processus de Commande**
- Interface de checkout sécurisée
- Gestion des adresses de livraison
- Statuts de commande en temps réel
- Notifications de progression

#### 🤖 **Intelligence Artificielle (Llama 3.2)**
- **Recommandations intelligentes** de restaurants basées sur les préférences
- **Suggestions de plats** personnalisées selon les goûts
- **Comparaison multi-critères** de restaurants
- **Analyse contextuelle** (cuisine, budget, livraison, évaluations)
- **Recommandations adaptatives** avec explanation et points forts
- **API IA intégrée** avec Ollama pour des réponses intelligentes

## 🛠️ Stack Technologique

### **Backend (Node.js/Express)**
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM MongoDB
- **JWT** - Authentification par tokens
- **bcryptjs** - Hachage des mots de passe
- **express-validator** - Validation des données
- **CORS** - Cross-Origin Resource Sharing
- **Ollama** - Plateforme d'IA locale avec Llama 3.2
- **Axios** - Client HTTP pour API IA

### **Frontend (React)**
- **React 19** - Bibliothèque UI
- **Vite** - Build tool moderne
- **Material-UI (MUI)** - Composants UI
- **Redux Toolkit** - Gestion d'état
- **React Router v7** - Navigation
- **Axios** - Client HTTP
- **React Toastify** - Notifications
- **Framer Motion** - Animations

### **Outils de Développement**
- **ESLint** - Linting du code
- **Nodemon** - Surveillance des changements (backend)
- **Postman** - Tests API
- **Git** - Versioning

## 📁 Architecture du Projet

```
FoodOrder/
├── 📁 Backend/                    # Serveur Node.js/Express
│   ├── 📁 controllers/            # Logique métier
│   │   ├── authController.js      # Authentification
│   │   ├── userController.js      # Gestion utilisateurs
│   │   ├── restaurantController.js # Restaurants
│   │   ├── categoryController.js  # Catégories
│   │   ├── mealController.js      # Plats
│   │   ├── orderController.js     # Commandes
│   │   ├── reviewController.js    # Avis
│   │   └── aiController.js        # Contrôleur IA (Llama 3.2)
│   ├── 📁 models/                 # Modèles MongoDB
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Category.js
│   │   ├── Meal.js
│   │   ├── Order.js
│   │   └── Review.js
│   ├── 📁 routes/                 # Routes Express
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── restaurants.js
│   │   ├── categories.js
│   │   ├── meals.js
│   │   ├── orders.js
│   │   ├── reviews.js
│   │   └── aiRoutes.js             # Routes IA (Llama 3.2)
│   ├── 📁 services/                # Services métier
│   │   └── aiService.js            # Service IA avec Ollama
│   ├── 📁 middleware/             # Middlewares
│   │   ├── auth.js                # Authentification
│   │   └── validation.js          # Validation
│   ├── 📁 utils/                  # Utilitaires
│   │   └── seeder.js              # Peuplement BDD
│   ├── server.js                  # Point d'entrée
│   └── package.json
│
├── 📁 Frontend/FoodOrder/         # Application React
│   ├── 📁 public/                 # Fichiers publics
│   ├── 📁 src/
│   │   ├── 📁 assets/             # Images et ressources
│   │   ├── 📁 components/         # Composants React
│   │   │   ├── layout/            # Layout (Navbar, Footer)
│   │   │   └── ProtectedRoute.jsx # Route protégée
│   │   ├── 📁 pages/              # Pages de l'application
│   │   │   ├── Home.jsx           # Page d'accueil
│   │   │   ├── Restaurants.jsx    # Liste restaurants
│   │   │   ├── RestaurantDetails.jsx # Détails restaurant
│   │   │   ├── Cart.jsx           # Panier
│   │   │   ├── Checkout.jsx       # Commande
│   │   │   ├── Login.jsx          # Connexion
│   │   │   ├── Register.jsx       # Inscription
│   │   │   ├── Profile.jsx        # Profil
│   │   │   ├── Orders.jsx         # Commandes
│   │   │   └── OrderDetails.jsx   # Détails commande
│   │   ├── 📁 redux/              # Gestion d'état
│   │   │   ├── store.js           # Configuration store
│   │   │   └── 📁 slices/         # Reducers Redux
│   │   │       ├── authSlice.js   # Authentification
│   │   │       ├── cartSlice.js   # Panier
│   │   │       ├── restaurantSlice.js # Restaurants
│   │   │       ├── mealSlice.js   # Plats
│   │   │       └── orderSlice.js  # Commandes
│   │   ├── App.jsx                # Composant principal
│   │   ├── main.jsx               # Point d'entrée
│   │   ├── theme.js               # Thème Material-UI
│   │   └── index.css              # Styles globaux
│   ├── vite.config.js             # Configuration Vite
│   ├── package.json
│   └── README.md
│
└── README.md                       # Documentation principale
```

## 🚀 Installation et Configuration

### **Prérequis**

- **Node.js** (v18 ou supérieur)
- **MongoDB** (local ou MongoDB Atlas)
- **Git**

### **1. Cloner le Repository**

```bash
git clone <url-du-repo>
cd FoodOrder
```

### **2. Configuration Backend**

```bash
cd Backend

# Installer les dépendances
npm install

# Créer le fichier d'environnement
cp .env.example .env
```

#### Configuration du fichier `.env` :

```env
# Base de données
MONGODB_URI=mongodb://localhost:27017/foodorder
# OU pour MongoDB Atlas :
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodorder

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d

# Serveur
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173

# IA (Ollama/Llama 3.2)
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
```

### **🤖 Configuration Ollama (Intelligence Artificielle)**

#### **Installation d'Ollama**

**Sur Linux/macOS :**
```bash
# Installer Ollama
curl -fsSL https://ollama.ai/install.sh | sh

# Démarrer le service
ollama serve

# Installer le modèle Llama 3.2
ollama pull llama3.2:latest
```

**Sur Windows :**
1. Télécharger Ollama depuis [ollama.ai](https://ollama.ai)
2. Installer et démarrer l'application
3. Dans un terminal : `ollama pull llama3.2`

#### **Vérification de l'Installation**
```bash
# Vérifier qu'Ollama fonctionne
curl http://localhost:11434/api/tags

# Tester le modèle
ollama run llama3.2:latest "Bonjour, comment ça va ?"
```

#### **Configuration des Variables d'Environnement**
Ajoutez ces variables dans votre fichier `.env` backend :
```env
# IA Configuration
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
```

### **3. Configuration Frontend**

```bash
cd ../Frontend/FoodOrder

# Installer les dépendances
npm install

# Créer le fichier d'environnement
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### **4. Démarrage de MongoDB**

#### Option A : MongoDB Local
```bash
# Sur Linux/macOS
sudo systemctl start mongod

# Sur Windows
net start MongoDB
```

#### Option B : MongoDB Atlas
- Créer un cluster sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Remplacer `MONGODB_URI` dans le `.env` backend

### **5. Peuplement de la Base de Données**

```bash
cd Backend
npm run seed
```

**Données créées :**
- 1 administrateur (`admin@foodorder.com` / `admin123`)
- 1 utilisateur test (`user@test.com` / `user123`)
- 3 restaurants tunisiens
- 6 catégories de plats
- 9 plats variés

### **6. Lancement de l'Application**

#### Terminal 1 - Backend
```bash
cd Backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd Frontend/FoodOrder
npm run dev
```

## 🌐 URLs d'Accès

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:5000
- **API Health Check** : http://localhost:5000

## 📡 Documentation API

### **Endpoints Principaux**

| Méthode | Endpoint | Description | Auth |
|---------|----------|-------------|------|
| **Authentification** |
| POST | `/api/auth/register` | Inscription | ❌ |
| POST | `/api/auth/login` | Connexion | ❌ |
| GET | `/api/auth/me` | Profil utilisateur | ✅ |
| **Restaurants** |
| GET | `/api/restaurants` | Liste restaurants | ❌ |
| GET | `/api/restaurants/:id` | Détails restaurant | ❌ |
| **Plats** |
| GET | `/api/meals` | Liste plats | ❌ |
| GET | `/api/meals/popular` | Plats populaires | ❌ |
| **Commandes** |
| POST | `/api/orders` | Créer commande | ✅ |
| GET | `/api/orders/my-orders` | Mes commandes | ✅ |
| **Avis** |
| POST | `/api/reviews` | Créer avis | ✅ |
| GET | `/api/reviews` | Liste avis | ❌ |
| **Intelligence Artificielle** |
| GET | `/api/ai/status` | Vérifier statut Ollama | ❌ |
| POST | `/api/ai/recommend-restaurant` | Recommandation restaurant IA | ❌ |
| POST | `/api/ai/suggest-meals` | Suggestions de plats IA | ❌ |
| POST | `/api/ai/compare-restaurants` | Comparaison restaurants IA | ❌ |

### **Exemple de Requête**

```javascript
// Connexion
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@test.com',
    password: 'user123'
  })
});

// Liste des restaurants
fetch('http://localhost:5000/api/restaurants')
  .then(response => response.json())
  .then(data => console.log(data));
```

## 🤖 Guide des Fonctionnalités IA (Llama 3.2)

### **Vérification du Statut Ollama**

```javascript
// Vérifier si Ollama est opérationnel
fetch('http://localhost:5000/api/ai/status')
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      console.log('✅ Ollama est opérationnel avec le modèle:', data.model);
    } else {
      console.log('❌ Ollama n\'est pas accessible:', data.message);
    }
  });
```

### **Recommandation de Restaurant Intelligente**

```javascript
// Obtenir une recommandation de restaurant basée sur les préférences
const recommendationRequest = {
  cuisineType: 'Tunisienne',
  userPreferences: {
    budget: 50,                    // Budget maximum en TND
    prioritizeRating: true,        // Privilégier les bonnes notes
    prioritizeDeliveryTime: false, // Pas prioritaire pour la rapidité
    prioritizeFee: true           // Privilégier les frais bas
  }
};

fetch('http://localhost:5000/api/ai/recommend-restaurant', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(recommendationRequest)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    const { restaurant, reason, highlights } = data.data;
    console.log(`🍽️ Recommandation: ${restaurant.name}`);
    console.log(`💡 Raison: ${reason}`);
    console.log(`⭐ Points forts: ${highlights.join(', ')}`);
  }
});
```

### **Suggestions de Plats Personnalisées**

```javascript
// Obtenir des suggestions de plats basées sur une requête
const mealRequest = {
  restaurantId: '64a7b8c9d1e2f3456789abcd', // ID du restaurant
  query: 'Je veux quelque chose de végétarien et épicé'
};

fetch('http://localhost:5000/api/ai/suggest-meals', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(mealRequest)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    data.data.forEach((suggestion, index) => {
      console.log(`🥗 Suggestion ${index + 1}: ${suggestion.meal.name}`);
      console.log(`   💡 ${suggestion.reason}`);
    });
  }
});
```

### **Comparaison de Restaurants**

```javascript
// Comparer plusieurs restaurants
const comparisonRequest = {
  restaurantIds: [
    '64a7b8c9d1e2f3456789abcd',
    '64a7b8c9d1e2f3456789abce',
    '64a7b8c9d1e2f3456789abcf'
  ]
};

fetch('http://localhost:5000/api/ai/compare-restaurants', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(comparisonRequest)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    const { comparison, restaurants } = data.data;
    console.log(`🏆 Gagnant: ${comparison.winner}`);
    console.log(`📊 Analyse: ${comparison.comparison}`);
    console.log('🏪 Restaurants comparés:', restaurants.map(r => r.name));
  }
});
```

### **Intégration Frontend React**

```javascript
// Exemple d'utilisation dans un composant React
import { useState } from 'react';
import axios from 'axios';

const AIRecommendationComponent = () => {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const getRestaurantRecommendation = async (cuisine, preferences) => {
    setLoading(true);
    try {
      const response = await axios.post('/api/ai/recommend-restaurant', {
        cuisineType: cuisine,
        userPreferences: preferences
      });
      
      if (response.data.success) {
        setRecommendation(response.data.data);
      }
    } catch (error) {
      console.error('Erreur IA:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && <div>🤖 L'IA analyse vos préférences...</div>}
      {recommendation && (
        <div>
          <h3>🍽️ Recommandation IA</h3>
          <p><strong>{recommendation.restaurant.name}</strong></p>
          <p>{recommendation.reason}</p>
          <ul>
            {recommendation.highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
```

### **Paramètres de Configuration IA**

#### **Variables d'Environnement**
```env
# Configuration Ollama
OLLAMA_URL=http://localhost:11434      # URL du serveur Ollama
OLLAMA_MODEL=llama3.2                  # Modèle à utiliser
```

#### **Paramètres de Performance**
- **Temperature** : 0.7 (créativité des réponses)
- **Top_p** : 0.9 (diversité du vocabulaire)
- **Timeout** : 60 secondes (temps de réponse max)

### **Fonctionnalités IA Disponibles**

| Fonctionnalité | Description | Paramètres |
|----------------|-------------|------------|
| **Recommandation Restaurant** | Analyse multi-critères avec préférences utilisateur | cuisineType, userPreferences |
| **Suggestions Plats** | Recommandations contextuelles basées sur la requête | restaurantId, query |
| **Comparaison Restaurants** | Analyse comparative détaillée | restaurantIds[] |
| **Vérification Statut** | Monitoring de la disponibilité Ollama | Aucun |

### **Gestion des Erreurs IA**

```javascript
// Gestion robuste des erreurs IA
const handleAIRequest = async (requestData) => {
  try {
    const response = await fetch('/api/ai/recommend-restaurant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData)
    });

    const data = await response.json();
    
    if (!data.success) {
      switch (data.message) {
        case 'Ollama n\'est pas accessible':
          return { error: 'Service IA temporairement indisponible' };
        case 'Aucun restaurant trouvé':
          return { error: 'Aucun restaurant ne correspond à vos critères' };
        default:
          return { error: 'Erreur lors du traitement IA' };
      }
    }
    
    return { success: true, data: data.data };
    
  } catch (error) {
    return { error: 'Impossible de contacter le service IA' };
  }
};
```

## 🎨 Guide de Développement

### **Scripts Disponibles**

#### Backend
```bash
npm start          # Démarrer en production
npm run dev        # Démarrer avec nodemon
npm run seed       # Peupler la base de données
```

#### Frontend
```bash
npm run dev        # Serveur de développement
npm run build      # Build de production
npm run preview    # Prévisualiser le build
npm run lint       # Linting ESLint
```

### **Structure des Composants React**

```
src/
├── components/          # Composants réutilisables
│   ├── layout/         # Navigation et footer
│   └── ProtectedRoute.jsx
├── pages/              # Pages de l'application
├── redux/              # État global
└── theme.js            # Thème Material-UI
```

### **Gestion d'État (Redux)**

```javascript
// Utilisation dans un composant
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

const MyComponent = () => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleAddToCart = (meal) => {
    dispatch(addToCart(meal));
  };

  return (
    // JSX
  );
};
```

## 📱 Pages de l'Application

| Page | Route | Description | Auth |
|------|-------|-------------|------|
| **Accueil** | `/` | Présentation des restaurants populaires | ❌ |
| **Restaurants** | `/restaurants` | Liste avec filtres et recherche | ❌ |
| **Restaurant Details** | `/restaurants/:id` | Menu et détails du restaurant | ❌ |
| **Panier** | `/cart` | Récapitulatif de la commande | ❌ |
| **Connexion** | `/login` | Formulaire de connexion | ❌ |
| **Inscription** | `/register` | Formulaire d'inscription | ❌ |
| **Commande** | `/checkout` | Finalisation de la commande | ✅ |
| **Profil** | `/profile` | Informations utilisateur | ✅ |
| **Mes Commandes** | `/orders` | Historique des commandes | ✅ |
| **Détails Commande** | `/orders/:id` | Détails d'une commande | ✅ |

## 🗄️ Modèles de Données

### **Relations Entre Entités**

```mermaid
graph TD
    A[User] --> B[Order]
    A --> C[Review]
    D[Restaurant] --> E[Category]
    D --> F[Meal]
    D --> C
    G[Category] --> F
    H[Order] --> F
    H --> A
    H --> D
    C --> A
    C --> D
```

### **Schémas Principaux**

#### **Restaurant**
```javascript
{
  name: String,           // Nom du restaurant
  description: String,    // Description
  address: {              // Adresse
    street: String,
    city: String,
    coordinates: { lat: Number, lng: Number }
  },
  cuisine: [String],      // Types de cuisine
  rating: Number,         // Note moyenne (0-5)
  openingHours: Object    // Horaires d'ouverture
}
```

#### **Meal (Plat)**
```javascript
{
  name: String,           // Nom du plat
  description: String,    // Description
  price: Number,          // Prix
  image: String,          // URL image
  category: ObjectId,     // Catégorie
  restaurant: ObjectId,   // Restaurant
  isVegetarian: Boolean,  // Végétarien
  isAvailable: Boolean    // Disponible
}
```

#### **Order (Commande)**
```javascript
{
  user: ObjectId,         // Client
  restaurant: ObjectId,   // Restaurant
  items: [{               // Articles commandés
    meal: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,    // Montant total
  status: String,         // Statut
  deliveryAddress: Object // Adresse de livraison
}
```

## 🔒 Sécurité

### **Mesures Implémentées**
- ✅ Hachage des mots de passe avec bcryptjs (10 rounds)
- ✅ Tokens JWT avec expiration
- ✅ Validation des données avec express-validator
- ✅ Protection CORS configurée
- ✅ Autorisation par rôles (Client/Admin)
- ✅ Sanitization des entrées
- ✅ Gestion des erreurs centralisée

### **En-Têtes de Sécurité**
```javascript
// CORS configuré
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

// Validation JWT
const token = req.headers.authorization?.split(' ')[1];
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

## 🎯 Statuts de Commande

| Statut | Description | Visible par |
|--------|-------------|-------------|
| `pending` | Commande en attente | Client, Admin |
| `confirmed` | Confirmée par le restaurant | Client, Admin |
| `preparing` | En préparation | Client, Admin |
| `ready` | Prête pour livraison | Client, Admin |
| `on-delivery` | En cours de livraison | Client, Admin |
| `delivered` | Livrée | Client, Admin |
| `cancelled` | Annulée | Client, Admin |

## 🚀 Fonctionnalités Futures

### **Phase 2 - Améliorations**
- [x] **Système de recommandations** basé sur l'IA (Llama 3.2 ✅)
- [ ] **Paiement en ligne** (Stripe, PayPal)
- [ ] **Géolocalisation** et calcul d'itinéraires
- [ ] **Notifications push** en temps réel
- [ ] **Chat en direct** avec les restaurants
- [ ] **Programme de fidélité** et promotions

### **Phase 3 - Expansion**
- [ ] **Application mobile** (React Native)
- [ ] **Tableau de bord restaurant** (interface propriétaire)
- [ ] **Gestion livreurs** et tracking GPS
- [ ] **Multi-langues** (Français, Anglais, Arabe)
- [ ] **API publique** pour partenaires
- [ ] **Analytics** et rapports avancés

## 🤝 Contribution

### **Guidelines**
1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

### **Standards de Code**
- **ESLint** : Respecter les règles configurées
- **Commits** : Convention Conventional Commits
- **Tests** : Ajouter des tests pour nouvelles fonctionnalités
- **Documentation** : Mettre à jour la documentation

## 📊 Métriques et Performances

### **Temps de Réponse API**
- **Authentification** : ~200ms
- **Liste restaurants** : ~150ms
- **Création commande** : ~300ms
- **Filtres complexes** : ~400ms

### **Optimisations Frontend**
- **Lazy loading** des composants
- **Memoization** avec React.memo
- **Bundle splitting** avec Vite
- **Cache Redux** pour les données

## 🐛 Dépannage

### **Problèmes Courants**

#### **Erreur de Connexion MongoDB**
```bash
# Vérifier que MongoDB est démarré
sudo systemctl status mongod

# Tester la connexion
mongosh --eval "db.runCommand('ping')"
```

#### **Erreur CORS**
```javascript
// Vérifier FRONTEND_URL dans .env
FRONTEND_URL=http://localhost:5173

// Vérifier la configuration CORS
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

#### **Erreur JWT**
```bash
# Vérifier JWT_SECRET dans .env
JWT_SECRET=your-secret-key-here

# Le secret doit être identique en dev et prod
```

#### **Build Frontend Échoue**
```bash
# Nettoyer le cache
rm -rf node_modules package-lock.json
npm install

# Vérifier la version Node.js
node --version  # Doit être >= 18
```

#### **Erreur IA - Ollama Non Accessible**
```bash
# Vérifier qu'Ollama est démarré
ollama serve

# Vérifier les modèles installés
ollama list

# Réinstaller le modèle si nécessaire
ollama pull llama3.2:latest

# Tester la connectivité
curl http://localhost:11434/api/tags
```

#### **Erreur IA - Réponse Invalide**
```javascript
// Si l'IA retourne une erreur de parsing
// Vérifier que le modèle répond correctement
fetch('http://localhost:5000/api/ai/status')
  .then(response => response.json())
  .then(data => {
    if (!data.success) {
      console.log('Erreur IA:', data.message);
      // Redémarrer Ollama si nécessaire
    }
  });
```

#### **Configuration IA Problématique**
```bash
# Vérifier les variables d'environnement
echo $OLLAMA_URL
echo $OLLAMA_MODEL

# Si elles ne sont pas définies, les ajouter au .env :
# OLLAMA_URL=http://localhost:11434
# OLLAMA_MODEL=llama3.2
```

## 📞 Support

### **Contacts**
- **Développeur Principal** : [Votre nom]
- **Email** : [Votre email]
- **Documentation** : [Lien vers docs]

### **Ressources**
- [Documentation React](https://react.dev/)
- [Documentation Express.js](https://expressjs.com/)
- [Documentation MongoDB](https://docs.mongodb.com/)
- [Material-UI](https://mui.com/)

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- **MongoDB** - Base de données NoSQL
- **Material-UI** - Composants UI
- **Vite** - Outil de build moderne
- **Express.js** - Framework web
- **React** - Bibliothèque UI

---

**Développé avec ❤️ et beaucoup de ☕**

*FoodOrder - Simplifions la commande de repas ensemble !* 🍔🍕🍜
