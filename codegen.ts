import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env['VITE_GRAPHQL_ENDPOINT'],
  documents: 'src/**/*.{ts,tsx,gql}',
  generates: {
    './src/graphql/__generated__/': {
      preset: 'client',
      plugins: [],
    },
    './graphql.schema.json': {
      plugins: ['introspection'],
    },
  },
};

export default config;
