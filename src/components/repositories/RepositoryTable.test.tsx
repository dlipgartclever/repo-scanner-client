import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { RepositoryTable } from './RepositoryTable';
import { Repository } from '@/graphql/__generated__/graphql.ts';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockRepositories: Repository[] = [
  { name: 'GreenridgeApp1', size: 1024, owner: 'testuser' },
  { name: 'GreenridgeApp2', size: 2048, owner: 'testuser' },
  { name: 'GreenridgeApp3', size: 512, owner: 'testuser' },
];

describe('RepositoryTable', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders repository table with data', () => {
    renderWithProviders(<RepositoryTable repositories={mockRepositories} />);

    expect(screen.getByText('GreenridgeApp1')).toBeInTheDocument();
    expect(screen.getByText('GreenridgeApp2')).toBeInTheDocument();
    expect(screen.getByText('GreenridgeApp3')).toBeInTheDocument();
  });

  it('displays owner information', () => {
    renderWithProviders(<RepositoryTable repositories={mockRepositories} />);

    const ownerCells = screen.getAllByText('testuser');
    expect(ownerCells).toHaveLength(3);
  });

  it('shows empty state when no repositories', () => {
    renderWithProviders(<RepositoryTable repositories={[]} />);

    expect(screen.getByText('No repositories found')).toBeInTheDocument();
  });

  it('navigates to details on row click', () => {
    renderWithProviders(<RepositoryTable repositories={mockRepositories} />);

    const firstRow = screen.getByText('GreenridgeApp1').closest('tr');
    if (firstRow) {
      fireEvent.click(firstRow);
    }

    expect(mockNavigate).toHaveBeenCalledWith('/repositories/GreenridgeApp1/testuser');
  });

  it('formats file sizes correctly', () => {
    renderWithProviders(<RepositoryTable repositories={mockRepositories} />);

    expect(screen.getByText('1.00 MB')).toBeInTheDocument();
    expect(screen.getByText('2.00 MB')).toBeInTheDocument();
    expect(screen.getByText('512 KB')).toBeInTheDocument();
  });
});
