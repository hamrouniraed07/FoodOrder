// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
  CircularProgress,
} from '@mui/material';
import { Restaurant } from '@mui/icons-material';
import { login, reset } from '../redux/slices/authSlice';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isLoading, isSuccess } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    if (isSuccess && user) {
      navigate('/');
    }

    return () => {
      dispatch(reset());
    };
  }, [user, isSuccess, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Restaurant sx={{ fontSize: 50, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Connexion
          </Typography>
          <Typography color="text.secondary">
            Connectez-vous pour commander vos plats préférés
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
            autoFocus
          />
          <TextField
            fullWidth
            label="Mot de passe"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, mb: 2 }}
            disabled={isLoading}
          >
            {isLoading ? <CircularProgress size={24} /> : 'Se connecter'}
          </Button>

          <Box textAlign="center">
            <Typography variant="body2">
              Pas encore de compte ?{' '}
              <Link component={RouterLink} to="/register" fontWeight="600">
                Créer un compte
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Comptes de test */}
        <Box mt={3} p={2} bgcolor="grey.100" borderRadius={2}>
          <Typography variant="body2" fontWeight="600" mb={1}>
            Comptes de test :
          </Typography>
          <Typography variant="caption" display="block">
            👤 Admin: admin@foodorder.com / admin123
          </Typography>
          <Typography variant="caption" display="block">
            👤 User: user@test.com / user123
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;