import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { StatsCard } from './StatsCard';

describe('StatsCard', () => {
  it('renders statistics card with title', () => {
    renderWithProviders(<StatsCard size={1024000} numberOfFiles={150} />);

    expect(screen.getByText('Statistics')).toBeInTheDocument();
  });

  it('displays formatted repository size', () => {
    renderWithProviders(<StatsCard size={2048000} numberOfFiles={100} />);

    expect(screen.getByText('1.95 GB')).toBeInTheDocument();
    expect(screen.getByText('Repository Size')).toBeInTheDocument();
  });

  it('displays formatted number of files', () => {
    renderWithProviders(<StatsCard size={1024000} numberOfFiles={1500} />);

    expect(screen.getByText('1,500')).toBeInTheDocument();
    expect(screen.getByText('Total Files')).toBeInTheDocument();
  });

  it('handles large file sizes correctly', () => {
    renderWithProviders(<StatsCard size={1073741824} numberOfFiles={5000} />);

    expect(screen.getByText('1024.00 GB')).toBeInTheDocument();
  });

  it('handles small file sizes correctly', () => {
    renderWithProviders(<StatsCard size={512} numberOfFiles={10} />);

    expect(screen.getByText('512 KB')).toBeInTheDocument();
  });
});
