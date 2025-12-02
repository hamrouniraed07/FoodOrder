// src/pages/RestaurantDetails.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Rating,
  CircularProgress,
  Tabs,
  Tab,
  IconButton,
} from '@mui/material';
import {
  Add,
  Schedule,
  LocalShipping,
  Restaurant as RestaurantIcon,
  Star,
} from '@mui/icons-material';
import { fetchRestaurantById } from '../redux/slices/restaurantSlice';
import { addToCart } from '../redux/slices/cartSlice';

const RestaurantDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentRestaurant: restaurant, isLoading } = useSelector(
    (state) => state.restaurants
  );

  const [selectedCategory, setSelectedCategory] = useState(0);

  useEffect(() => {
    dispatch(fetchRestaurantById(id));
  }, [dispatch, id]);

  const handleAddToCart = (meal) => {
    dispatch(addToCart({ meal: { ...meal, restaurant }, quantity: 1 }));
  };

  if (isLoading || !restaurant) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={50} />
      </Container>
    );
  }

  // Grouper les plats par catégorie
  const mealsByCategory = {};
  restaurant.meals?.forEach((meal) => {
    const categoryName = meal.category?.name || 'Autres';
    if (!mealsByCategory[categoryName]) {
      mealsByCategory[categoryName] = [];
    }
    mealsByCategory[categoryName].push(meal);
  });

  const categories = Object.keys(mealsByCategory);

  return (
    <Box>
      {/* Restaurant Header */}
      <Box
        sx={{
          position: 'relative',
          height: 300,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${restaurant.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <Container maxWidth="lg" sx={{ pb: 4 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            {restaurant.name}
          </Typography>
          <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
            <Box display="flex" alignItems="center" gap={0.5}>
              <Rating value={restaurant.rating} precision={0.1} readOnly />
              <Typography>({restaurant.reviewCount} avis)</Typography>
            </Box>
            <Chip label={restaurant.deliveryTime} icon={<Schedule />} />
            <Chip
              label={`Livraison: ${restaurant.deliveryFee} DT`}
              icon={<LocalShipping />}
            />
            {restaurant.cuisine?.map((type) => (
              <Chip key={type} label={type} />
            ))}
          </Box>
          <Typography variant="body1" sx={{ mt: 2, opacity: 0.9 }}>
            {restaurant.description}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Restaurant Info */}
        <Box mb={4}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" color="text.secondary">
                Adresse
              </Typography>
              <Typography>
                {restaurant.address?.street}, {restaurant.address?.city}
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" color="text.secondary">
                Téléphone
              </Typography>
              <Typography>{restaurant.phone}</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" color="text.secondary">
                Commande minimum
              </Typography>
              <Typography>{restaurant.minimumOrder} DT</Typography>
            </Grid>
          </Grid>
        </Box>

        {/* Categories Tabs */}
        {categories.length > 0 && (
          <>
            <Tabs
              value={selectedCategory}
              onChange={(e, newValue) => setSelectedCategory(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
            >
              {categories.map((category) => (
                <Tab key={category} label={category} />
              ))}
            </Tabs>

            {/* Meals Grid */}
            <Grid container spacing={3}>
              {mealsByCategory[categories[selectedCategory]]?.map((meal) => (
                <Grid item xs={12} sm={6} md={4} key={meal._id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardMedia
                      component="img"
                      height="180"
                      image={meal.image}
                      alt={meal.name}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                        <Typography variant="h6" fontWeight="600">
                          {meal.name}
                        </Typography>
                        {meal.isPopular && (
                          <Chip
                            label="Populaire"
                            size="small"
                            color="error"
                            icon={<Star />}
                          />
                        )}
                      </Box>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        mb={2}
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {meal.description}
                      </Typography>

                      <Box display="flex" gap={0.5} mb={2} flexWrap="wrap">
                        {meal.isVegetarian && (
                          <Chip label="Végétarien" size="small" color="success" />
                        )}
                        {meal.isVegan && (
                          <Chip label="Vegan" size="small" color="success" />
                        )}
                        {meal.isSpicy && <Chip label="Épicé" size="small" color="error" />}
                      </Box>

                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Box>
                          <Typography variant="h6" fontWeight="bold" color="primary.main">
                            {meal.price} DT
                          </Typography>
                          {meal.discount > 0 && (
                            <Typography
                              variant="caption"
                              sx={{ textDecoration: 'line-through' }}
                              color="text.secondary"
                            >
                              {meal.originalPrice} DT
                            </Typography>
                          )}
                        </Box>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Add />}
                          onClick={() => handleAddToCart(meal)}
                          disabled={!meal.isAvailable}
                        >
                          {meal.isAvailable ? 'Ajouter' : 'Indisponible'}
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {categories.length === 0 && (
          <Box textAlign="center" py={8}>
            <RestaurantIcon sx={{ fontSize: 80, color: 'grey.300', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Aucun plat disponible pour le moment
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default RestaurantDetails;