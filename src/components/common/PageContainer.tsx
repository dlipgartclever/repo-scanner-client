import React from 'react';
import { Container, Box } from '@mui/material';

interface PageContainerProps {
  children: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const PageContainer: React.FC<PageContainerProps> = ({ children, maxWidth = 'lg' }) => {
  return (
    <Container maxWidth={maxWidth}>
      <Box sx={{ py: 3 }}>{children}</Box>
    </Container>
  );
};
