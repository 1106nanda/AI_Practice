import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Careers: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Careers at Triorel
      </Typography>
      <Typography variant="body1">
        Join our team of exceptional engineers and designers to build the future of digital transformation.
      </Typography>
    </Container>
  );
};

export default Careers;
