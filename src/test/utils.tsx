import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { BrowserRouter } from 'react-router-dom';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { darkTheme } from '../theme/darkTheme';
import { TokenProvider } from '../context/TokenContext';
import { InMemoryCache } from '@apollo/client';

interface WrapperProps {
  children: React.ReactNode;
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  mocks?: MockedResponse[];
  initialRoute?: string;
}

const cache = new InMemoryCache({});

const createWrapper = (mocks: MockedResponse[] = []) => {
  const Wrapper: React.FC<WrapperProps> = ({ children }) => (
    <MockedProvider mocks={mocks} cache={cache}>
      <ThemeProvider theme={darkTheme}>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <TokenProvider>{children}</TokenProvider>
        </BrowserRouter>
      </ThemeProvider>
    </MockedProvider>
  );
  return Wrapper;
};

export const renderWithProviders = (ui: React.ReactElement, { mocks = [], ...renderOptions }: CustomRenderOptions = {}) => {
  return render(ui, { wrapper: createWrapper(mocks), ...renderOptions });
};

export { renderWithProviders as render };
export * from '@testing-library/react';
