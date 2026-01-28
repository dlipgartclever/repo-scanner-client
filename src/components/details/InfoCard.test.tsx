import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { InfoCard } from './InfoCard';

describe('InfoCard', () => {
  it('renders repository information correctly', () => {
    renderWithProviders(<InfoCard name="TestRepo" owner="testuser" isPrivate={false} />);

    expect(screen.getByText('Info')).toBeInTheDocument();
    expect(screen.getByText('TestRepo')).toBeInTheDocument();
    expect(screen.getByText('testuser')).toBeInTheDocument();
  });

  it('displays private visibility status', () => {
    renderWithProviders(<InfoCard name="TestRepo" owner="testuser" isPrivate={true} />);

    expect(screen.getByText('Private')).toBeInTheDocument();
  });

  it('displays public visibility status', () => {
    renderWithProviders(<InfoCard name="TestRepo" owner="testuser" isPrivate={false} />);

    expect(screen.getByText('Public')).toBeInTheDocument();
  });

  it('shows all required labels', () => {
    renderWithProviders(<InfoCard name="TestRepo" owner="testuser" isPrivate={false} />);

    expect(screen.getByText('Repository Name')).toBeInTheDocument();
    expect(screen.getByText('Owner')).toBeInTheDocument();
    expect(screen.getByText('Visibility')).toBeInTheDocument();
  });
});
