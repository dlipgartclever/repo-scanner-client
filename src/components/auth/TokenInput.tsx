import React, { useState } from 'react';
import { Card, CardContent, TextField, Button, Typography, Box, InputAdornment, IconButton, Alert } from '@mui/material';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useToken } from '@/hooks/useToken.ts';

const TOKEN_MIN_LENGTH = 40;

export const TokenInput: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setToken } = useToken();
  const navigate = useNavigate();

  const validateToken = (token: string): boolean => {
    if (!token.trim()) {
      setError('Please enter a GitHub token');
      return false;
    }
    if (token.length < TOKEN_MIN_LENGTH) {
      setError(`Token must be at least ${TOKEN_MIN_LENGTH} characters`);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setError(null);

    const trimmedToken = inputValue.trim();

    if (!validateToken(trimmedToken)) {
      return;
    }

    try {
      setToken(trimmedToken);
      navigate('/repositories');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to set token';
      setError(errorMessage);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
    if (error) {
      setError(null);
    }
  };

  const toggleShowToken = (): void => {
    setShowToken((prev) => !prev);
  };

  return (
    <Card sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <VpnKeyIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h2" gutterBottom>
            GitHub Authentication
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Enter your GitHub Personal Access Token to scan your repositories.
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="GitHub Token"
            type={showToken ? 'text' : 'password'}
            value={inputValue}
            onChange={handleInputChange}
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            error={Boolean(error)}
            autoComplete="off"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={toggleShowToken} edge="end" aria-label={showToken ? 'Hide token' : 'Show token'}>
                    {showToken ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Button type="submit" variant="contained" fullWidth size="large" endIcon={<ArrowForwardIcon />} disabled={!inputValue.trim()}>
            Scan Repositories
          </Button>
        </form>

        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
            Your token is stored securely in session storage and never sent to third parties. We recommend using a token with minimal
            permissions (read-only access to repositories).
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
