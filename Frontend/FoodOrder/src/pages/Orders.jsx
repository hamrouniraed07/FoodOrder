// src/pages/Orders.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  Button,
  CircularProgress,
  Grid,
} from '@mui/material';
import { Receipt, Visibility } from '@mui/icons-material';
import { fetchMyOrders } from '../redux/slices/orderSlice';

const statusColors = {
  pending: 'warning',
  confirmed: 'info',
  preparing: 'info',
  ready: 'success',
  'on-delivery': 'primary',
  delivered: 'success',
  cancelled: 'error',
};

const statusLabels = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  ready: 'Prête',
  'on-delivery': 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const Orders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list: orders, isLoading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={50} />
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Receipt sx={{ fontSize: 100, color: 'grey.300', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Aucune commande
        </Typography>
        <Typography color="text.secondary" mb={3}>
          Vous n'avez pas encore passé de commande
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/restaurants')}
        >
          Commander maintenant
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Mes Commandes
      </Typography>
      <Typography color="text.secondary" mb={4}>
        Historique et suivi de vos commandes
      </Typography>

      <Grid container spacing={3}>
        {orders.map((order) => (
          <Grid item xs={12} key={order._id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Box>
                    <Typography variant="h6" fontWeight="600" gutterBottom>
                      {order.restaurant?.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Commande #{order._id.slice(-8)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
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
                    size="medium"
                  />
                </Box>

                <Box mb={2}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Articles commandés :
                  </Typography>
                  {order.items.slice(0, 3).map((item, index) => (
                    <Typography key={index} variant="body2">
                      • {item.quantity}x {item.name || item.meal?.name}
                    </Typography>
                  ))}
                  {order.items.length > 3 && (
                    <Typography variant="body2" color="text.secondary">
                      ... et {order.items.length - 3} autre(s)
                    </Typography>
                  )}
                </Box>

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight="600" color="primary.main">
                    {order.pricing.total.toFixed(2)} DT
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<Visibility />}
                    onClick={() => navigate(`/orders/${order._id}`)}
                  >
                    Voir les détails
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Orders;