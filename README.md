# GitHub Scanner Client

React application for exploring GitHub repositories using GraphQL.

## Prerequisites

- Node.js 18+
- A running GraphQL server with the required schema

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your GraphQL endpoint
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

## Security

- Tokens are stored in session storage (cleared on browser close)
- Tokens are never logged or sent to third parties
- Use tokens with minimal required permissions

