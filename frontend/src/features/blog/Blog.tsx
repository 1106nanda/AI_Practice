import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Blog: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Insights & Blog
      </Typography>
      <Typography variant="body1">
        Read the latest insights from our technology experts.
      </Typography>
    </Container>
  );
};

export default Blog;
