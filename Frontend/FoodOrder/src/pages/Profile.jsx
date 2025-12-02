// src/pages/Profile.jsx
import { useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Avatar,
  Chip,
} from '@mui/material';
import { AccountCircle, Email, Phone, LocationOn, CalendarToday } from '@mui/icons-material';

// Petit composant réutilisable déclaré hors du rendu principal
const ProfileItem = ({ icon, label, value }) => (
  <Box display="flex" alignItems="center" gap={2} mb={2}>
    <Box sx={{ color: 'primary.main' }}>{icon}</Box>
    <Box>
      <Typography variant="caption" color="text.secondary" display="block">
        {label}
      </Typography>
      <Typography variant="body1">{value || 'Non renseigné'}</Typography>
    </Box>
  </Box>
);

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={4}>
          <Avatar
            sx={{
              width: 120,
              height: 120,
              bgcolor: 'primary.main',
              fontSize: '3rem',
              mb: 2,
            }}
          >
            {user.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {user.name}
          </Typography>
          <Chip
            label={user.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
            color={user.role === 'admin' ? 'error' : 'primary'}
          />
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <ProfileItem icon={<Email />} label="Email" value={user.email} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ProfileItem icon={<Phone />} label="Téléphone" value={user.phone} />
          </Grid>
          <Grid item xs={12}>
            <ProfileItem
              icon={<LocationOn />}
              label="Adresse"
              value={
                user.address
                  ? `${user.address.street}, ${user.address.city} ${user.address.postalCode || ''}`
                  : null
              }
            />
          </Grid>
          <Grid item xs={12}>
            <ProfileItem
              icon={<CalendarToday />}
              label="Membre depuis"
              value={new Date(user.createdAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Profile;