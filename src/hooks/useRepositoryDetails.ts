import { useQuery } from '@apollo/client';
import { useToken } from '@/hooks/useToken.ts';
import { GetRepositoryDetailsDocument, RepositoryDetails } from '@/graphql/__generated__/graphql.ts';

interface UseRepositoryDetailsResult {
  details: RepositoryDetails | undefined;
  loading: boolean;
  error: Error | undefined;
  refetch: () => void;
}

export const useRepositoryDetails = (repoName?: string, owner?: string): UseRepositoryDetailsResult => {
  const { token } = useToken();

  const { data, loading, error, refetch } = useQuery(GetRepositoryDetailsDocument, {
    variables: { token: token ?? '', owner: owner ?? '', repoName: repoName ?? '' },
    skip: !token || !repoName || !owner,
    notifyOnNetworkStatusChange: true,
  });

  return {
    details: data?.repositoryDetails,
    loading,
    error: error ? new Error(error.message) : undefined,
    refetch: () => {
      refetch();
    },
  };
};
