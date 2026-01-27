import React from 'react';
import { PageContainer } from '../components/common';
import { TokenInput } from '../components/auth';
import { useToken } from '@/hooks/useToken.ts';

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useToken();

  if (isAuthenticated) {
    console.log('authenticated');
  }

  return (
    <PageContainer maxWidth="sm">
      <TokenInput />
    </PageContainer>
  );
};
