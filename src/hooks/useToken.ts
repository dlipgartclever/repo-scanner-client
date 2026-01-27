import { useContext } from 'react';
import { TokenContext, TokenContextValue } from '@/context/TokenContext.tsx';

export const useToken = (): TokenContextValue => {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useToken must be used within a TokenProvider');
  }
  return context;
};
