import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Chip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

import { useToken } from '@/hooks/useToken.ts';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, clearToken } = useToken();

  const handleLogout = (): void => {
    clearToken();
    navigate('/');
  };

  const handleLogoClick = (): void => {
    navigate('/');
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            cursor: 'pointer',
            '&:hover': { opacity: 0.8 },
          }}
          onClick={handleLogoClick}
        >
          <GitHubIcon sx={{ fontSize: 32 }} />
          <Typography variant="h3" component="h1">
            GitHub Scanner
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {isAuthenticated && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip
              label="Authenticated"
              size="small"
              sx={{
                backgroundColor: 'rgba(63, 185, 80, 0.2)',
                color: 'success.main',
                border: '1px solid',
                borderColor: 'success.main',
              }}
            />
            <Button variant="outlined" size="small" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ color: 'text.secondary' }}>
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};
