// src/components/layout/Footer.jsx
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { Restaurant, Facebook, Twitter, Instagram } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'secondary.main',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" mb={2}>
              <Restaurant sx={{ mr: 1 }} />
              <Typography variant="h6" fontWeight="bold">
                FoodOrder
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Votre plateforme de commande de repas en ligne. Des restaurants de qualité livrés chez vous.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Liens rapides
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link href="/restaurants" color="inherit" underline="hover">
                Restaurants
              </Link>
              <Link href="/about" color="inherit" underline="hover">
                À propos
              </Link>
              <Link href="/contact" color="inherit" underline="hover">
                Contact
              </Link>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Suivez-nous
            </Typography>
            <Box display="flex" gap={2}>
              <Link href="#" color="inherit">
                <Facebook />
              </Link>
              <Link href="#" color="inherit">
                <Twitter />
              </Link>
              <Link href="#" color="inherit">
                <Instagram />
              </Link>
            </Box>
          </Grid>
        </Grid>

        <Box mt={4} pt={3} borderTop="1px solid rgba(255,255,255,0.1)" textAlign="center">
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} FoodOrder. Tous droits réservés.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;