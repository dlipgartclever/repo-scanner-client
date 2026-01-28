import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { TokenInput } from './TokenInput';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('TokenInput', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
  });

  it('renders the token input form', () => {
    renderWithProviders(<TokenInput />);

    expect(screen.getByText('GitHub Authentication')).toBeInTheDocument();
    expect(screen.getByLabelText('GitHub Token')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /scan repositories/i })).toBeInTheDocument();
  });

  it('shows error when submitting empty token', async () => {
    renderWithProviders(<TokenInput />);

    const submitButton = screen.getByRole('button', { name: /scan repositories/i });
    expect(submitButton).toBeDisabled();
  });

  it('shows error when token is too short', async () => {
    renderWithProviders(<TokenInput />);

    const input = screen.getByLabelText('GitHub Token');
    fireEvent.change(input, { target: { value: 'short' } });

    const submitButton = screen.getByRole('button', { name: /scan repositories/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/token must be at least/i)).toBeInTheDocument();
    });
  });

  it('navigates to repositories on valid token submission', async () => {
    renderWithProviders(<TokenInput />);

    const validToken = 'ghp_' + 'x'.repeat(40);
    const input = screen.getByLabelText('GitHub Token');
    fireEvent.change(input, { target: { value: validToken } });

    const submitButton = screen.getByRole('button', { name: /scan repositories/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/repositories');
    });
  });

  it('toggles password visibility', () => {
    renderWithProviders(<TokenInput />);

    const input = screen.getByLabelText('GitHub Token');
    expect(input).toHaveAttribute('type', 'password');

    const toggleButton = screen.getByLabelText('Show token');
    fireEvent.click(toggleButton);

    expect(input).toHaveAttribute('type', 'text');
  });
});
