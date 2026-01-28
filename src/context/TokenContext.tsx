import React, { createContext, useCallback, useMemo, useState } from 'react';

export interface TokenContextValue {
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  clearToken: () => void;
}

export const TokenContext = createContext<TokenContextValue | undefined>(undefined);

const TOKEN_STORAGE_KEY = 'github_scanner_token';

interface TokenProviderProps {
  children: React.ReactNode;
}

export const TokenProvider: React.FC<TokenProviderProps> = ({ children }) => {
  const [token, setTokenState] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const setToken = useCallback((newToken: string) => {
    try {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, newToken);
      setTokenState(newToken);
    } catch {
      setTokenState(newToken);
    }
  }, []);

  const clearToken = useCallback(() => {
    try {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      setTokenState(null);
    } catch {
      setTokenState(null);
    }
  }, []);

  const value = useMemo<TokenContextValue>(
    () => ({
      token,
      isAuthenticated: token !== null && token.length > 0,
      setToken,
      clearToken,
    }),
    [token, setToken, clearToken],
  );

  return <TokenContext.Provider value={value}>{children}</TokenContext.Provider>;
};
