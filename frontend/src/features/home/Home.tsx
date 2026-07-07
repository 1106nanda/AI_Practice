import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  return (
    <Box>
      <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Typography variant="h2" component="h1" gutterBottom>
              Transforming Ideas Into Digital Excellence
            </Typography>
            <Typography variant="h5" sx={{ mb: 4, maxWidth: '800px' }}>
              We help businesses modernize, innovate, and scale through world-class technology solutions.
            </Typography>
            <Button component={RouterLink} to="/contact" variant="contained" color="secondary" size="large">
              Start Your Digital Transformation
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
