import { gql } from '@apollo/client';

export const GET_REPOSITORIES = gql`
  query GetRepositories($token: String!) {
    repositories(token: $token) {
      name
      size
      owner
    }
  }
`;

export const GET_REPOSITORY_DETAILS = gql`
  query GetRepositoryDetails($token: String!, $owner: String!, $repoName: String!) {
    repositoryDetails(token: $token, owner: $owner, repoName: $repoName) {
      name
      size
      owner
      isPrivate
      numberOfFiles
      contentOfOneYamlFile
      activeWebhooks {
        id
        name
        url
        active
        events
      }
    }
  }
`;
