import { graphql, HttpResponse } from 'msw';

const mockRepositories = [
  { name: 'GreenridgeApp1', size: 1024, owner: 'testuser' },
  { name: 'GreenridgeApp2', size: 2048, owner: 'testuser' },
  { name: 'GreenridgeApp3', size: 512, owner: 'testuser' },
];

const mockRepositoryDetails = {
  name: 'GreenridgeApp1',
  size: 1024,
  owner: 'testuser',
  isPrivate: false,
  numberOfFiles: 42,
  contentOfOneYamlFile: `name: CI Pipeline
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build
        run: npm run build`,
  activeWebhooks: [
    {
      id: '1',
      name: 'web',
      url: 'https://example.com/webhook',
      active: true,
      events: ['push', 'pull_request'],
    },
  ],
};

export const handlers = [
  graphql.query('GetRepositories', () => {
    return HttpResponse.json({
      data: {
        repositories: mockRepositories,
      },
    });
  }),

  graphql.query('GetRepositoryDetails', () => {
    return HttpResponse.json({
      data: {
        repositoryDetails: mockRepositoryDetails,
      },
    });
  }),
];
