// src/pages/OrderDetails.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
  Divider,
  Card,
  CardContent,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Restaurant,
  LocationOn,
  Phone,
  Schedule,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';
import { fetchOrderById, cancelOrder } from '../redux/slices/orderSlice';

const statusSteps = ['pending', 'confirmed', 'preparing', 'ready', 'on-delivery', 'delivered'];

const statusLabels = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  ready: 'Prête',
  'on-delivery': 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const statusColors = {
  pending: 'warning',
  confirmed: 'info',
  preparing: 'info',
  ready: 'success',
  'on-delivery': 'primary',
  delivered: 'success',
  cancelled: 'error',
};

const OrderDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentOrder: order } = useSelector((state) => state.orders);

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  const handleCancelOrder = async () => {
    if (!cancelReason.trim()) {
      return;
    }

    try {
      await dispatch(cancelOrder({ id, reason: cancelReason })).unwrap();
      setCancelDialogOpen(false);
    } catch (error) {
      console.error('Cancel error:', error);
    }
  };

  if (!order) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={50} />
      </Container>
    );
  }

  const activeStep = order.status === 'cancelled' 
    ? -1 
    : statusSteps.indexOf(order.status);

  const canCancel = ['pending', 'confirmed'].includes(order.status);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Commande #{order._id.slice(-8)}
          </Typography>
          <Typography color="text.secondary">
            {new Date(order.createdAt).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Typography>
        </Box>
        <Chip
          label={statusLabels[order.status]}
          color={statusColors[order.status]}
          size="large"
          icon={
            order.status === 'delivered' ? (
              <CheckCircle />
            ) : order.status === 'cancelled' ? (
              <Cancel />
            ) : null
          }
        />
      </Box>

      <Grid container spacing={3}>
        {/* Left: Order Info */}
        <Grid item xs={12} md={8}>
          {/* Status Stepper */}
          {order.status !== 'cancelled' && (
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" fontWeight="600" gutterBottom>
                Statut de la commande
              </Typography>
              <Stepper activeStep={activeStep} alternativeLabel sx={{ mt: 2 }}>
                {statusSteps.map((step) => (
                  <Step key={step}>
                    <StepLabel>{statusLabels[step]}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Paper>
          )}

          {/* Restaurant Info */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box display="flex" alignItems="start" gap={2}>
              <Restaurant sx={{ fontSize: 40, color: 'primary.main' }} />
              <Box flexGrow={1}>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  {order.restaurant?.name}
                </Typography>
                <Box display="flex" gap={2} flexWrap="wrap">
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {order.restaurant?.address?.street},{' '}
                      {order.restaurant?.address?.city}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <Phone fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {order.restaurant?.phone}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Items */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Articles commandés
            </Typography>
            {order.items.map((item, index) => (
              <Box key={index}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  py={2}
                >
                  <Box>
                    <Typography fontWeight="600">
                      {item.quantity}x {item.name || item.meal?.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.price.toFixed(2)} DT l'unité
                    </Typography>
                  </Box>
                  <Typography fontWeight="600">
                    {(item.price * item.quantity).toFixed(2)} DT
                  </Typography>
                </Box>
                {index < order.items.length - 1 && <Divider />}
              </Box>
            ))}
          </Paper>

          {/* Delivery Address */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Adresse de livraison
            </Typography>
            <Box display="flex" gap={1} mb={1}>
              <LocationOn color="action" />
              <Box>
                <Typography>{order.deliveryAddress.street}</Typography>
                <Typography>
                  {order.deliveryAddress.city} {order.deliveryAddress.postalCode}
                </Typography>
                <Typography color="text.secondary">
                  <Phone fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                  {order.deliveryAddress.phone}
                </Typography>
                {order.deliveryAddress.instructions && (
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    <strong>Instructions :</strong> {order.deliveryAddress.instructions}
                  </Typography>
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Right: Summary & Actions */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Résumé
            </Typography>

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Sous-total</Typography>
              <Typography>{order.pricing.subtotal.toFixed(2)} DT</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Frais de livraison</Typography>
              <Typography>{order.pricing.deliveryFee.toFixed(2)} DT</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography>TVA</Typography>
              <Typography>{order.pricing.tax.toFixed(2)} DT</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={3}>
              <Typography variant="h6" fontWeight="bold">
                Total
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary.main">
                {order.pricing.total.toFixed(2)} DT
              </Typography>
            </Box>

            <Box mb={2}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Mode de paiement
              </Typography>
              <Chip
                label={
                  order.payment.method === 'cash'
                    ? 'Paiement à la livraison'
                    : order.payment.method
                }
                size="small"
              />
            </Box>

            {order.estimatedDeliveryTime && (
              <Box mb={3}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Heure de livraison estimée
                </Typography>
                <Box display="flex" alignItems="center" gap={0.5}>
                  <Schedule fontSize="small" color="primary" />
                  <Typography>
                    {new Date(order.estimatedDeliveryTime).toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Typography>
                </Box>
              </Box>
            )}

            {canCancel && (
              <Button
                fullWidth
                variant="outlined"
                color="error"
                onClick={() => setCancelDialogOpen(true)}
              >
                Annuler la commande
              </Button>
            )}

            {order.status === 'cancelled' && order.cancellationReason && (
              <Card sx={{ bgcolor: 'error.light', color: 'error.contrastText' }}>
                <CardContent>
                  <Typography variant="body2" fontWeight="600" gutterBottom>
                    Raison d'annulation :
                  </Typography>
                  <Typography variant="body2">{order.cancellationReason}</Typography>
                </CardContent>
              </Card>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Cancel Dialog */}
      <Dialog open={cancelDialogOpen} onClose={() => setCancelDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Annuler la commande</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Êtes-vous sûr de vouloir annuler cette commande ?
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Raison de l'annulation"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialogOpen(false)}>Retour</Button>
          <Button
            onClick={handleCancelOrder}
            color="error"
            variant="contained"
            disabled={!cancelReason.trim()}
          >
            Confirmer l'annulation
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default OrderDetails;