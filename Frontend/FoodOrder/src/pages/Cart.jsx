// src/pages/Cart.jsx
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Divider,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';
import { Add, Remove, Delete, ShoppingCart } from '@mui/icons-material';
import {
  selectCartItems,
  selectCartTotal,
  selectCartRestaurant,
  updateQuantity,
  removeFromCart,
  clearCart,
} from '../redux/slices/cartSlice';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const restaurant = useSelector(selectCartRestaurant);
  const { user } = useSelector((state) => state.auth);

  const handleQuantityChange = (mealId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      dispatch(updateQuantity({ mealId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (mealId) => {
    dispatch(removeFromCart(mealId));
  };

  const handleClearCart = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
      dispatch(clearCart());
    }
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <ShoppingCart sx={{ fontSize: 100, color: 'grey.300', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Votre panier est vide
        </Typography>
        <Typography color="text.secondary" mb={3}>
          Ajoutez des plats depuis nos restaurants
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/restaurants')}
        >
          Découvrir les restaurants
        </Button>
      </Container>
    );
  }

  const deliveryFee = restaurant?.deliveryFee || 5;
  const total = cartTotal + deliveryFee;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Mon Panier
        </Typography>
        <Button
          variant="outlined"
          color="error"
          startIcon={<Delete />}
          onClick={handleClearCart}
        >
          Vider le panier
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            {restaurant && (
              <Box mb={3}>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  {restaurant.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {restaurant.address?.street}, {restaurant.address?.city}
                </Typography>
                <Divider sx={{ my: 2 }} />
              </Box>
            )}

            {cartItems.map((item) => (
              <Card key={item._id} sx={{ display: 'flex', mb: 2 }}>
                <CardMedia
                  component="img"
                  sx={{ width: 120, objectFit: 'cover' }}
                  image={item.image}
                  alt={item.name}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="start">
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mb={1}>
                        {item.description?.substring(0, 100)}...
                      </Typography>
                      <Typography variant="h6" color="primary.main">
                        {item.price} DT
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveItem(item._id)}
                    >
                      <Delete />
                    </IconButton>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1} mt={2}>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(item._id, item.quantity, -1)}
                    >
                      <Remove />
                    </IconButton>
                    <Typography fontWeight="600">{item.quantity}</Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(item._id, item.quantity, 1)}
                    >
                      <Add />
                    </IconButton>
                    <Typography color="text.secondary" ml={2}>
                      = {(item.price * item.quantity).toFixed(2)} DT
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Résumé de la commande
            </Typography>

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Sous-total</Typography>
              <Typography>{cartTotal.toFixed(2)} DT</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography>Frais de livraison</Typography>
              <Typography>{deliveryFee.toFixed(2)} DT</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={3}>
              <Typography variant="h6" fontWeight="bold">
                Total
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary.main">
                {total.toFixed(2)} DT
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleCheckout}
            >
              Passer la commande
            </Button>

            <Button
              fullWidth
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => navigate('/restaurants')}
            >
              Continuer mes achats
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;