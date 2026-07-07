import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Services: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Our Services
      </Typography>
      <Typography variant="body1">
        Discover how our Custom Web Application Development, Cloud Engineering, and AI Solutions can accelerate your business.
      </Typography>
    </Container>
  );
};

export default Services;
