// src/pages/Restaurants.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Rating,
  CircularProgress,
  Pagination,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Paper,
  Divider,
} from '@mui/material';
import { 
  Search, 
  Schedule, 
  LocalShipping, 
  SmartToy,
  AutoAwesome,
  Close,
  TrendingUp,
  LocalDining,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { fetchRestaurants } from '../redux/slices/restaurantSlice';
import axios from 'axios';

const MotionCard = motion(Card);

const Restaurants = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list: restaurants, isLoading, totalPages, currentPage } = useSelector(
    (state) => state.restaurants
  );

  const [filters, setFilters] = useState({
    search: '',
    cuisine: '',
    sort: 'rating',
    page: 1,
  });

  // États pour la recommandation IA
  const [aiDialogOpen, setAiDialogOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [aiError, setAiError] = useState(null);
  const [selectedAiCuisine, setSelectedAiCuisine] = useState('');

  useEffect(() => {
    dispatch(fetchRestaurants(filters));
  }, [dispatch, filters]);

  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value, page: 1 });
  };

  const handleCuisineChange = (e) => {
    setFilters({ ...filters, cuisine: e.target.value, page: 1 });
  };

  const handleSortChange = (e) => {
    setFilters({ ...filters, sort: e.target.value, page: 1 });
  };

  const handlePageChange = (event, value) => {
    setFilters({ ...filters, page: value });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fonction pour obtenir une recommandation IA
  const handleAIRecommendation = async () => {
    if (!selectedAiCuisine) {
      setAiError('Veuillez sélectionner un type de cuisine');
      return;
    }

    setAiLoading(true);
    setAiError(null);
    setAiRecommendation(null);

    try {
      const response = await axios.post('http://localhost:5000/api/ai/recommend-restaurant', {
        cuisineType: selectedAiCuisine,
        userPreferences: {
          prioritizeRating: true
        }
      });

      if (response.data.success) {
        setAiRecommendation(response.data.data);
      } else {
        setAiError(response.data.message);
      }
    } catch (error) {
      console.error('Erreur IA:', error);
      setAiError(error.response?.data?.message || 'Erreur lors de la recommandation. Assurez-vous qu\'Ollama est démarré.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleViewRecommendedRestaurant = () => {
    if (aiRecommendation?.restaurant?._id) {
      navigate(`/restaurants/${aiRecommendation.restaurant._id}`);
      setAiDialogOpen(false);
    }
  };

  const cuisineTypes = [
    'Tunisienne',
    'Italienne',
    'Française',
    'Chinoise',
    'Japonaise',
    'Fast-Food',
    'Pizza',
    'Burger',
    'Autre',
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* AI Recommendation Banner */}
      <Paper 
        elevation={3}
        sx={{ 
          mb: 4, 
          p: 3, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 2,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <Box display="flex" alignItems="center" gap={2} mb={1}>
              <SmartToy sx={{ fontSize: 40 }} />
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  Recommandation IA
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Laissez notre intelligence artificielle vous recommander le meilleur restaurant
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AutoAwesome />}
              onClick={() => setAiDialogOpen(true)}
              sx={{
                bgcolor: 'white',
                color: '#667eea',
                fontWeight: 'bold',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Obtenir une recommandation
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Header & Filters */}
      <Box mb={4}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Tous les restaurants
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={3}>
          Découvrez nos restaurants partenaires
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Rechercher un restaurant..."
              value={filters.search}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel>Type de cuisine</InputLabel>
              <Select
                value={filters.cuisine}
                label="Type de cuisine"
                onChange={handleCuisineChange}
              >
                <MenuItem value="">Tous</MenuItem>
                {cuisineTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel>Trier par</InputLabel>
              <Select value={filters.sort} label="Trier par" onChange={handleSortChange}>
                <MenuItem value="rating">Meilleure note</MenuItem>
                <MenuItem value="name">Nom A-Z</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      {/* Loading */}
      {isLoading ? (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress size={50} />
        </Box>
      ) : (
        <>
          {/* Restaurants Grid */}
          {restaurants.length === 0 ? (
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                Aucun restaurant trouvé
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {restaurants.map((restaurant, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={restaurant._id}>
                  <MotionCard
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -8 }}
                    sx={{
                      cursor: 'pointer',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                    onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={restaurant.image}
                      alt={restaurant.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="600" gutterBottom noWrap>
                        {restaurant.name}
                      </Typography>

                      <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <Rating value={restaurant.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="body2" color="text.secondary">
                          {restaurant.rating} ({restaurant.reviewCount})
                        </Typography>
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
                        {restaurant.description}
                      </Typography>

                      <Box display="flex" gap={0.5} mb={2} flexWrap="wrap">
                        {restaurant.cuisine.slice(0, 2).map((type) => (
                          <Chip key={type} label={type} size="small" />
                        ))}
                      </Box>

                      <Box display="flex" alignItems="center" gap={2}>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Schedule fontSize="small" color="action" />
                          <Typography variant="caption" color="text.secondary">
                            {restaurant.deliveryTime}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <LocalShipping fontSize="small" color="action" />
                          <Typography variant="caption" color="text.secondary">
                            {restaurant.deliveryFee} DT
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </MotionCard>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}

      {/* AI Recommendation Dialog */}
      <Dialog 
        open={aiDialogOpen} 
        onClose={() => setAiDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box display="flex" alignItems="center" gap={1}>
              <SmartToy color="primary" />
              <Typography variant="h6">Recommandation IA</Typography>
            </Box>
            <Button 
              onClick={() => setAiDialogOpen(false)}
              sx={{ minWidth: 'auto', p: 1 }}
            >
              <Close />
            </Button>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          {!aiRecommendation ? (
            <Box>
              <Typography variant="body1" gutterBottom>
                Sélectionnez un type de cuisine et laissez l'IA analyser tous les restaurants pour vous recommander le meilleur choix.
              </Typography>
              
              <Box mt={3}>
                <FormControl fullWidth>
                  <InputLabel>Type de cuisine *</InputLabel>
                  <Select
                    value={selectedAiCuisine}
                    label="Type de cuisine *"
                    onChange={(e) => setSelectedAiCuisine(e.target.value)}
                  >
                    {cuisineTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {aiError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {aiError}
                </Alert>
              )}

              <Box mt={3} textAlign="center">
                <Button
                  variant="contained"
                  size="large"
                  startIcon={aiLoading ? <CircularProgress size={20} color="inherit" /> : <AutoAwesome />}
                  onClick={handleAIRecommendation}
                  disabled={aiLoading || !selectedAiCuisine}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  {aiLoading ? 'L\'IA analyse...' : 'Obtenir la recommandation'}
                </Button>
              </Box>
            </Box>
          ) : (
            <Box>
              {/* Restaurant recommandé */}
              <Box 
                sx={{ 
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  borderRadius: 2,
                  p: 2,
                  mb: 3,
                }}
              >
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <TrendingUp color="success" />
                  <Typography variant="h6" fontWeight="bold">
                    Meilleur choix IA
                  </Typography>
                </Box>
                
                <Card>
                  <CardMedia
                    component="img"
                    height="200"
                    image={aiRecommendation.restaurant.image}
                    alt={aiRecommendation.restaurant.name}
                  />
                  <CardContent>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      {aiRecommendation.restaurant.name}
                    </Typography>
                    
                    <Box display="flex" alignItems="center" gap={1} mb={2}>
                      <Rating value={aiRecommendation.restaurant.rating} precision={0.1} readOnly />
                      <Typography variant="body2">
                        {aiRecommendation.restaurant.rating}/5 ({aiRecommendation.restaurant.reviewCount} avis)
                      </Typography>
                    </Box>

                    <Box display="flex" gap={1} mb={2} flexWrap="wrap">
                      {aiRecommendation.restaurant.cuisine.map((type) => (
                        <Chip key={type} label={type} size="small" color="primary" />
                      ))}
                    </Box>

                    <Grid container spacing={2} mb={2}>
                      <Grid item xs={4}>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Schedule fontSize="small" />
                          <Typography variant="body2">{aiRecommendation.restaurant.deliveryTime}</Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={4}>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <LocalShipping fontSize="small" />
                          <Typography variant="body2">{aiRecommendation.restaurant.deliveryFee} DT</Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={4}>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <LocalDining fontSize="small" />
                          <Typography variant="body2">Min: {aiRecommendation.restaurant.minimumOrder} DT</Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    <Typography variant="body2" color="text.secondary">
                      {aiRecommendation.restaurant.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>

              {/* Raison de la recommandation */}
              <Paper elevation={0} sx={{ bgcolor: 'grey.50', p: 2, mb: 2 }}>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  💡 Pourquoi ce restaurant ?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {aiRecommendation.reason}
                </Typography>
              </Paper>

              {/* Points forts */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  ✨ Points forts
                </Typography>
                <Box component="ul" sx={{ pl: 2, mt: 1 }}>
                  {aiRecommendation.highlights.map((highlight, index) => (
                    <Typography 
                      key={index} 
                      component="li" 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ mb: 0.5 }}
                    >
                      {highlight}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          {aiRecommendation ? (
            <>
              <Button onClick={() => {
                setAiRecommendation(null);
                setSelectedAiCuisine('');
              }}>
                Nouvelle recommandation
              </Button>
              <Button 
                variant="contained" 
                onClick={handleViewRecommendedRestaurant}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                Voir le restaurant
              </Button>
            </>
          ) : (
            <Button onClick={() => setAiDialogOpen(false)}>
              Fermer
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Restaurants;