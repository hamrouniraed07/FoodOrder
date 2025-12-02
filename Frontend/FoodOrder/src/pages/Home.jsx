// src/pages/Home.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Rating,
  CircularProgress,
} from '@mui/material';
import { Restaurant as RestaurantIcon, DeliveryDining, Star } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { fetchRestaurants } from '../redux/slices/restaurantSlice';
import { fetchPopularMeals } from '../redux/slices/mealSlice';

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list: restaurants, isLoading: restaurantsLoading } = useSelector(
    (state) => state.restaurants
  );

  useEffect(() => {
    dispatch(fetchRestaurants({ limit: 6, sort: 'rating' }));
    dispatch(fetchPopularMeals());
  }, [dispatch]);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          color: 'white',
          py: 10,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" fontWeight="bold" gutterBottom>
              Commandez vos plats préférés
            </Typography>
            <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
              Des restaurants de qualité livrés chez vous en quelques clics
            </Typography>
            <Button
              variant="contained"
              size="large"
              color="secondary"
              onClick={() => navigate('/restaurants')}
              sx={{ px: 6, py: 1.5, fontSize: '1.1rem' }}
            >
              Découvrir les restaurants
            </Button>
          </MotionBox>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {[
            {
              icon: <RestaurantIcon sx={{ fontSize: 50 }} />,
              title: 'Large choix',
              description: 'Des dizaines de restaurants à votre disposition',
            },
            {
              icon: <DeliveryDining sx={{ fontSize: 50 }} />,
              title: 'Livraison rapide',
              description: 'Vos plats livrés en 30-45 minutes',
            },
            {
              icon: <Star sx={{ fontSize: 50 }} />,
              title: 'Qualité garantie',
              description: 'Des restaurants sélectionnés et notés',
            },
          ].map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <MotionBox
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                textAlign="center"
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h5" fontWeight="600" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">{feature.description}</Typography>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Popular Restaurants */}
      <Box sx={{ bgcolor: 'background.default', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" gutterBottom align="center" mb={4}>
            Restaurants populaires
          </Typography>

          {restaurantsLoading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={3}>
              {restaurants.slice(0, 6).map((restaurant, index) => (
                <Grid item xs={12} sm={6} md={4} key={restaurant._id}>
                  <MotionCard
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    sx={{ cursor: 'pointer', height: '100%' }}
                    onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={restaurant.image}
                      alt={restaurant.name}
                    />
                    <CardContent>
                      <Typography variant="h6" fontWeight="600" gutterBottom>
                        {restaurant.name}
                      </Typography>
                      <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <Rating value={restaurant.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="body2" color="text.secondary">
                          ({restaurant.reviewCount})
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" mb={1}>
                        {restaurant.cuisine.join(', ')}
                      </Typography>
                      <Box display="flex" gap={1}>
                        <Chip label={restaurant.deliveryTime} size="small" />
                        <Chip label={`${restaurant.deliveryFee} DT`} size="small" color="primary" />
                      </Box>
                    </CardContent>
                  </MotionCard>
                </Grid>
              ))}
            </Grid>
          )}

          <Box textAlign="center" mt={4}>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/restaurants')}
            >
              Voir tous les restaurants
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Prêt à commander ?
          </Typography>
          <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
            Inscrivez-vous maintenant et profitez de nos offres
          </Typography>
          <Button
            variant="contained"
            size="large"
            color="secondary"
            onClick={() => navigate('/register')}
            sx={{ px: 6, py: 1.5 }}
          >
            Créer un compte
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;