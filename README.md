# GitHub Scanner Client

A production-ready React application for exploring GitHub repositories using GraphQL.

## Features

- **Token Authentication**: Secure GitHub Personal Access Token input
- **Repository List**: Browse all accessible repositories in a clean table view
- **Repository Details**: View detailed information including:
  - Meta information (name, owner, visibility)
  - Statistics (size, file count)
  - YAML file content viewer
  - Active webhooks list
- **Dark Theme**: GitHub-inspired dark mode UI
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 18** with TypeScript (strict mode)
- **Material UI 5** for components and styling
- **Apollo Client** for GraphQL queries
- **React Router 6** for navigation
- **Vite** for fast development and building
- **Vitest** for unit testing

## Prerequisites

- Node.js 18+ 
- npm or yarn
- A running GraphQL server with the required schema

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your GraphQL endpoint
```

## Configuration

Create a `.env` file with:

```env
VITE_GRAPHQL_ENDPOINT=http://localhost:4000/graphql
```

## Development

```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── common/         # Shared UI components
│   ├── details/        # Repository detail cards
│   ├── layout/         # App layout components
│   └── repositories/   # Repository list components
├── context/            # React context providers
├── graphql/            # Apollo client and queries
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── test/               # Test utilities and mocks
├── theme/              # Material UI theme
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## GraphQL Schema

The application expects a GraphQL server with:

```graphql
type Query {
  repositories(token: String!): [Repository!]!
  repositoryDetails(token: String!, repoName: String!): RepositoryDetails!
}

type Repository {
  name: String!
  size: Int!
  owner: String!
}

type RepositoryDetails {
  name: String!
  size: Int!
  owner: String!
  isPrivate: Boolean!
  numberOfFiles: Int!
  contentOfOneYamlFile: String
  activeWebhooks: [Webhook!]!
}

type Webhook {
  id: String!
  name: String!
  url: String!
  active: Boolean!
  events: [String!]!
}
```

## Security

- Tokens are stored in session storage (cleared on browser close)
- Tokens are never logged or sent to third parties
- Use tokens with minimal required permissions

## Architecture Decisions

- **Modular Components**: Each component has a single responsibility
- **Custom Hooks**: Business logic separated from UI components
- **Centralized State**: Token managed via React Context
- **Type Safety**: Strict TypeScript with no `any` types
- **Error Boundaries**: Graceful error handling with retry options
- **Observability**: Structured logging for debugging

## License

MIT
