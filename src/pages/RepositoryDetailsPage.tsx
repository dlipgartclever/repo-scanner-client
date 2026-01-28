import React from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { Typography, Box, Button, Grid, Breadcrumbs, Link } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RefreshIcon from '@mui/icons-material/Refresh';
import HomeIcon from '@mui/icons-material/Home';
import { PageContainer, LoadingSpinner, ErrorAlert } from '../components/common';
import { InfoCard, StatsCard, YamlCard, WebhooksCard } from '../components/details';
import { useRepositoryDetails } from '../hooks/useRepositoryDetails';
import { useToken } from '@/hooks/useToken.ts';

export const RepositoryDetailsPage: React.FC = () => {
  const { repoName, owner } = useParams<{ repoName: string; owner: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useToken();
  const { details, loading, error, refetch } = useRepositoryDetails(repoName, owner);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleBack = (): void => {
    navigate('/repositories');
  };

  const decodedRepoName = repoName ? decodeURIComponent(repoName) : '';

  return (
    <PageContainer>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link
            component="button"
            underline="hover"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              color: 'text.secondary',
              cursor: 'pointer',
            }}
            onClick={() => navigate('/repositories')}
          >
            <HomeIcon sx={{ fontSize: 16 }} />
            Repositories
          </Link>
          <Typography color="text.primary">{decodedRepoName}</Typography>
        </Breadcrumbs>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button variant="outlined" size="small" startIcon={<ArrowBackIcon />} onClick={handleBack}>
              Back
            </Button>
            <Typography variant="h2">{decodedRepoName}</Typography>
          </Box>
          <Button variant="outlined" size="small" startIcon={<RefreshIcon />} onClick={refetch} disabled={loading}>
            Refresh
          </Button>
        </Box>
      </Box>

      {loading && <LoadingSpinner message="Loading repository details..." />}

      {error && <ErrorAlert title="Failed to load repository details" message={error.message} onRetry={refetch} />}

      {!loading && !error && details && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <InfoCard name={details.name} owner={details.owner} isPrivate={details.isPrivate} />
          </Grid>
          <Grid item xs={12} md={6}>
            <StatsCard size={details.size} numberOfFiles={details.numberOfFiles} />
          </Grid>
          <Grid item xs={12}>
            <YamlCard content={details.contentOfOneYamlFile} />
          </Grid>
          <Grid item xs={12}>
            <WebhooksCard webhooks={details.activeWebhooks} />
          </Grid>
        </Grid>
      )}
    </PageContainer>
  );
};
