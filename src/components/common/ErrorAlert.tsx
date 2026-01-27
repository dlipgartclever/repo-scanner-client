import React from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

interface ErrorAlertProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ title = 'Error', message, onRetry }) => {
  return (
    <Alert
      severity="error"
      sx={{
        backgroundColor: 'rgba(248, 81, 73, 0.1)',
        border: '1px solid rgba(248, 81, 73, 0.4)',
      }}
    >
      <AlertTitle>{title}</AlertTitle>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span>{message}</span>
        {onRetry && (
          <Button variant="outlined" size="small" startIcon={<RefreshIcon />} onClick={onRetry} sx={{ alignSelf: 'flex-start', mt: 1 }}>
            Retry
          </Button>
        )}
      </Box>
    </Alert>
  );
};
