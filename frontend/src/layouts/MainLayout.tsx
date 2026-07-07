import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Helmet } from 'react-helmet';

const MainLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Helmet>
        <title>Triorel Technologies | IT Services & Digital Transformation</title>
        <meta name="description" content="Transforming Ideas Into Digital Excellence with Triorel Technologies." />
        <meta property="og:title" content="Triorel Technologies | IT Services & Digital Transformation" />
        <meta property="og:description" content="Transforming Ideas Into Digital Excellence with Triorel Technologies." />
      </Helmet>
      <AppBar position="static" color="transparent" elevation={1}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'primary.main', fontWeight: 'bold' }}>
              TRIOREL
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
              <Button component={RouterLink} to="/about" color="inherit">About</Button>
              <Button component={RouterLink} to="/services" color="inherit">Services</Button>
              <Button component={RouterLink} to="/careers" color="inherit">Careers</Button>
              <Button component={RouterLink} to="/blog" color="inherit">Blog</Button>
              <Button component={RouterLink} to="/contact" variant="contained" color="primary">Contact Us</Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: (theme) => theme.palette.grey[200] }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            {"Copyright © Triorel Technologies Private Limited "}
            {new Date().getFullYear()}
            {"."}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;
