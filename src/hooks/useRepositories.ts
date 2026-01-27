import { useQuery } from '@apollo/client';
import { useToken } from '@/hooks/useToken.ts';
import { GetRepositoriesDocument, Repository } from '@/graphql/__generated__/graphql.ts';

interface UseRepositoriesResult {
  repositories: Repository[] | undefined;
  loading: boolean;
  error: Error | undefined;
  refetch: () => void;
}

export const useRepositories = (): UseRepositoriesResult => {
  const { token } = useToken();

  const { data, loading, error, refetch } = useQuery(GetRepositoriesDocument, {
    variables: { token: token ?? '' },
    skip: !token,
    notifyOnNetworkStatusChange: true,
  });

  return {
    repositories: data?.repositories,
    loading,
    error: error ? new Error(error.message) : undefined,
    refetch: () => {
      refetch();
    },
  };
};
