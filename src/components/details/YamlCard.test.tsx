import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { YamlCard } from './YamlCard';

const mockYamlContent = `name: CI Pipeline
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest`;

const mockWriteText = vi.fn(() => Promise.resolve());

describe('YamlCard', () => {
  beforeEach(() => {
    mockWriteText.mockClear();
    vi.stubGlobal('navigator', {
      clipboard: {
        writeText: mockWriteText,
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders YAML card with title', () => {
    renderWithProviders(<YamlCard content={mockYamlContent} />);

    expect(screen.getByText('YAML Content')).toBeInTheDocument();
  });

  it('displays YAML content when provided', () => {
    renderWithProviders(<YamlCard content={mockYamlContent} />);

    expect(screen.getByText(/name: CI Pipeline/)).toBeInTheDocument();
    expect(screen.getByText(/runs-on: ubuntu-latest/)).toBeInTheDocument();
  });

  it('shows empty state when no content', () => {
    renderWithProviders(<YamlCard content={null} />);

    expect(screen.getByText('No YAML file found in this repository')).toBeInTheDocument();
  });

  it('shows empty state when content is undefined', () => {
    renderWithProviders(<YamlCard content={undefined} />);

    expect(screen.getByText('No YAML file found in this repository')).toBeInTheDocument();
  });

  it('displays copy button when content is available', () => {
    renderWithProviders(<YamlCard content={mockYamlContent} />);

    const copyButton = screen.getByRole('button', { name: /copy to clipboard/i });
    expect(copyButton).toBeInTheDocument();
  });

  it('does not display copy button when no content', () => {
    renderWithProviders(<YamlCard content={null} />);

    const copyButton = screen.queryByRole('button', { name: /copy to clipboard/i });
    expect(copyButton).not.toBeInTheDocument();
  });

  it('copies content to clipboard on button click', async () => {
    renderWithProviders(<YamlCard content={mockYamlContent} />);

    const copyButton = screen.getByRole('button', { name: /copy to clipboard/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(mockWriteText).toHaveBeenCalledWith(mockYamlContent);
    });
  });

  it('shows success message after copying', async () => {
    renderWithProviders(<YamlCard content={mockYamlContent} />);

    const copyButton = screen.getByRole('button', { name: /copy to clipboard/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(screen.getByText('Copied to clipboard')).toBeInTheDocument();
    });
  });

  it('handles copy failure gracefully', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockWriteText.mockRejectedValueOnce(new Error('Copy failed'));

    renderWithProviders(<YamlCard content={mockYamlContent} />);

    const copyButton = screen.getByRole('button', { name: /copy to clipboard/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith('Failed to copy content');
    });

    consoleErrorSpy.mockRestore();
  });
});
