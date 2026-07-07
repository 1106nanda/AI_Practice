import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Contact: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Contact Us
      </Typography>
      <Typography variant="body1">
        Get in touch with our experts.
      </Typography>
    </Container>
  );
};

export default Contact;
