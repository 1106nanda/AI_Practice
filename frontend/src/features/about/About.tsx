import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const About: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        About Us
      </Typography>
      <Typography variant="body1">
        Triorel Technologies Private Limited is an IT Services and Digital Transformation company established in June 2026.
      </Typography>
    </Container>
  );
};

export default About;
