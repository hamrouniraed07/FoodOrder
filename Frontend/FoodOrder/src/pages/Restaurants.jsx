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
} from '@mui/material';
import { Search, Schedule, LocalShipping } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { fetchRestaurants } from '../redux/slices/restaurantSlice';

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

  const cuisineTypes = [
    'Tunisienne',
    'Italienne',
    'Française',
    'Chinoise',
    'Japonaise',
    'Fast-Food',
    'Pizza',
    'Burger',
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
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
    </Container>
  );
};

export default Restaurants;