// src/pages/Checkout.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Divider,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import {
  CreditCard,
  AccountBalance,
  LocalAtm,
  ShoppingBag,
} from '@mui/icons-material';
import {
  selectCartItems,
  selectCartTotal,
  selectCartRestaurant,
  clearCart,
} from '../redux/slices/cartSlice';
import { createOrder } from '../redux/slices/orderSlice';
import { toast } from 'react-toastify';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const restaurant = useSelector(selectCartRestaurant);
  const { user } = useSelector((state) => state.auth);
  const { isLoading } = useSelector((state) => state.orders);

  const [deliveryAddress, setDeliveryAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || 'Tunis',
    postalCode: user?.address?.postalCode || '',
    phone: user?.phone || '',
    instructions: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const deliveryFee = restaurant?.deliveryFee || 5;
  const tax = cartTotal * 0.07; // 7% tax
  const total = cartTotal + deliveryFee + tax;

  const validateForm = () => {
    const newErrors = {};

    if (!deliveryAddress.street.trim()) {
      newErrors.street = 'L\'adresse est requise';
    }
    if (!deliveryAddress.city.trim()) {
      newErrors.city = 'La ville est requise';
    }
    if (!deliveryAddress.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddressChange = (e) => {
    setDeliveryAddress({
      ...deliveryAddress,
      [e.target.name]: e.target.value,
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    const orderData = {
      restaurant: restaurant._id,
      items: cartItems.map((item) => ({
        meal: item._id,
        quantity: item.quantity,
      })),
      deliveryAddress,
      payment: {
        method: paymentMethod,
      },
    };

    try {
      const result = await dispatch(createOrder(orderData)).unwrap();
      dispatch(clearCart());
      navigate(`/orders/${result._id}`);
    } catch (error) {
      console.error('Order error:', error);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Finaliser la commande
      </Typography>

      <Grid container spacing={3}>
        {/* Left: Forms */}
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Adresse de livraison
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Adresse"
                    name="street"
                    value={deliveryAddress.street}
                    onChange={handleAddressChange}
                    error={!!errors.street}
                    helperText={errors.street}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Ville"
                    name="city"
                    value={deliveryAddress.city}
                    onChange={handleAddressChange}
                    error={!!errors.city}
                    helperText={errors.city}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Code postal"
                    name="postalCode"
                    value={deliveryAddress.postalCode}
                    onChange={handleAddressChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Téléphone"
                    name="phone"
                    value={deliveryAddress.phone}
                    onChange={handleAddressChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Instructions de livraison (optionnel)"
                    name="instructions"
                    multiline
                    rows={2}
                    value={deliveryAddress.instructions}
                    onChange={handleAddressChange}
                    placeholder="Ex: Sonnez à l'interphone, 2ème étage..."
                  />
                </Grid>
              </Grid>
            </Box>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Mode de paiement
            </Typography>
            <FormControl component="fieldset">
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <FormControlLabel
                  value="cash"
                  control={<Radio />}
                  label={
                    <Box display="flex" alignItems="center" gap={1}>
                      <LocalAtm />
                      <Typography>Paiement à la livraison (Cash)</Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  value="card"
                  control={<Radio />}
                  label={
                    <Box display="flex" alignItems="center" gap={1}>
                      <CreditCard />
                      <Typography>Carte bancaire (bientôt disponible)</Typography>
                    </Box>
                  }
                  disabled
                />
                <FormControlLabel
                  value="online"
                  control={<Radio />}
                  label={
                    <Box display="flex" alignItems="center" gap={1}>
                      <AccountBalance />
                      <Typography>Paiement en ligne (bientôt disponible)</Typography>
                    </Box>
                  }
                  disabled
                />
              </RadioGroup>
            </FormControl>
          </Paper>
        </Grid>

        {/* Right: Order Summary */}
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Récapitulatif
            </Typography>

            <Box mb={2}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Restaurant
              </Typography>
              <Typography fontWeight="600">{restaurant?.name}</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box mb={2}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Articles ({cartItems.length})
              </Typography>
              {cartItems.map((item) => (
                <Box
                  key={item._id}
                  display="flex"
                  justifyContent="space-between"
                  mb={1}
                >
                  <Typography variant="body2">
                    {item.quantity}x {item.name}
                  </Typography>
                  <Typography variant="body2">
                    {(item.price * item.quantity).toFixed(2)} DT
                  </Typography>
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Sous-total</Typography>
              <Typography>{cartTotal.toFixed(2)} DT</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Frais de livraison</Typography>
              <Typography>{deliveryFee.toFixed(2)} DT</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography>TVA (7%)</Typography>
              <Typography>{tax.toFixed(2)} DT</Typography>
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
              onClick={handleSubmit}
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={20} /> : <ShoppingBag />}
            >
              {isLoading ? 'En cours...' : 'Confirmer la commande'}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Checkout;