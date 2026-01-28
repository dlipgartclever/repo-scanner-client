import React from 'react';
import { Navigate } from 'react-router-dom';
import { Typography, Box, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import StorageIcon from '@mui/icons-material/Storage';
import { PageContainer, LoadingSpinner, ErrorAlert } from '../components/common';
import { RepositoryTable } from '../components/repositories';
import { useRepositories } from '../hooks/useRepositories';
import { useToken } from '@/hooks/useToken.ts';

export const RepositoriesPage: React.FC = () => {
  const { isAuthenticated } = useToken();
  const { repositories, loading, error, refetch } = useRepositories();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageContainer>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <StorageIcon sx={{ fontSize: 28, color: 'primary.main' }} />
            <Typography variant="h2">Repositories</Typography>
          </Box>
          <Button variant="outlined" size="small" startIcon={<RefreshIcon />} onClick={refetch} disabled={loading}>
            Refresh
          </Button>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Browse and explore your GitHub repositories
        </Typography>
      </Box>

      {loading && <LoadingSpinner message="Loading repositories..." />}

      {error && <ErrorAlert title="Failed to load repositories" message={error.message} onRetry={refetch} />}

      {!loading && !error && repositories && <RepositoryTable repositories={repositories} />}
    </PageContainer>
  );
};
