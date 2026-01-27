import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client';
import { onError } from '@apollo/client/link/error';
import { logger } from '../utils/logger';

const GRAPHQL_ENDPOINT = import.meta.env.VITE_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql';

const httpLink = new HttpLink({
  uri: GRAPHQL_ENDPOINT,
});

const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      logger.error('GraphQL Error', {
        message,
        locations,
        path,
        operation: operation.operationName,
      });
    });
  }

  if (networkError) {
    logger.error('Network Error', {
      message: networkError.message,
      operation: operation.operationName,
    });
  }
});

const loggingLink = new ApolloLink((operation, forward) => {
  const startTime = Date.now();
  
  logger.info('GraphQL Request', {
    operation: operation.operationName,
    variables: operation.variables,
  });

  return forward(operation).map((response) => {
    const duration = Date.now() - startTime;
    
    logger.info('GraphQL Response', {
      operation: operation.operationName,
      duration: `${duration}ms`,
    });

    return response;
  });
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, loggingLink, httpLink]),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          repositories: {
            merge: false,
          },
          repositoryDetails: {
            merge: false,
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
    },
    query: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
  },
});
