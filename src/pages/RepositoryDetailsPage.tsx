import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { PageContainer, LoadingSpinner, ErrorAlert } from '../components/common';
import { useRepositoryDetails } from '../hooks/useRepositoryDetails';
import { useToken } from '@/hooks/useToken.ts';

export const RepositoryDetailsPage: React.FC = () => {
  const { repoName, owner } = useParams<{ repoName: string; owner: string }>();
  const { isAuthenticated } = useToken();
  const { details, loading, error, refetch } = useRepositoryDetails(repoName, owner);

  console.log(details);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageContainer>
      {loading && <LoadingSpinner message="Loading repository details..." />}

      {error && <ErrorAlert title="Failed to load repository details" message={error.message} onRetry={refetch} />}
    </PageContainer>
  );
};
