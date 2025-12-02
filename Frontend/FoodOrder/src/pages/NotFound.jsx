// src/pages/NotFound.jsx
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import { Home, Restaurant } from '@mui/icons-material';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="70vh"
        textAlign="center"
      >
        <Restaurant sx={{ fontSize: 120, color: 'grey.300', mb: 2 }} />
        
        <Typography variant="h1" fontWeight="bold" color="primary.main" gutterBottom>
          404
        </Typography>
        
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Page non trouvée
        </Typography>
        
        <Typography variant="body1" color="text.secondary" mb={4}>
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </Typography>

        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            size="large"
            startIcon={<Home />}
            onClick={() => navigate('/')}
          >
            Retour à l'accueil
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/restaurants')}
          >
            Voir les restaurants
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default NotFound;