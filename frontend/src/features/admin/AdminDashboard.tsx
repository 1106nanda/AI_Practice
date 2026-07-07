import React from 'react';
import { Typography, Box } from '@mui/material';

const AdminDashboard: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      <Typography variant="body1">
        Welcome to the Triorel Admin Portal. Here you can manage pages, leads, and analytics.
      </Typography>
    </Box>
  );
};

export default AdminDashboard;
