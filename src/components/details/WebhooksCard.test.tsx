import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/utils';
import { WebhooksCard } from './WebhooksCard';
import { Webhook } from '@/graphql/__generated__/graphql.ts';

const mockWebhooks: Webhook[] = [
  {
    id: 1,
    name: 'Deploy Hook',
    url: 'https://example.com/webhook/deploy',
    events: ['push', 'pull_request', 'release'],
    active: true,
  },
  {
    id: 2,
    name: 'CI Hook',
    url: 'https://example.com/webhook/ci',
    events: ['push'],
    active: true,
  },
  {
    id: 3,
    name: 'Inactive Hook',
    url: 'https://example.com/webhook/inactive',
    events: ['issues'],
    active: false,
  },
];

describe('WebhooksCard', () => {
  it('renders webhooks card with title', () => {
    renderWithProviders(<WebhooksCard webhooks={mockWebhooks} />);

    expect(screen.getByText('Active Webhooks')).toBeInTheDocument();
  });

  it('displays active webhooks count', () => {
    renderWithProviders(<WebhooksCard webhooks={mockWebhooks} />);

    expect(screen.getByText('2 active')).toBeInTheDocument();
  });

  it('renders all webhook names', () => {
    renderWithProviders(<WebhooksCard webhooks={mockWebhooks} />);

    expect(screen.getByText('Deploy Hook')).toBeInTheDocument();
    expect(screen.getByText('CI Hook')).toBeInTheDocument();
    expect(screen.getByText('Inactive Hook')).toBeInTheDocument();
  });

  it('displays webhook URLs', () => {
    renderWithProviders(<WebhooksCard webhooks={mockWebhooks} />);

    expect(screen.getByText('https://example.com/webhook/deploy')).toBeInTheDocument();
    expect(screen.getByText('https://example.com/webhook/ci')).toBeInTheDocument();
  });

  it('shows webhook events as chips', async () => {
    renderWithProviders(<WebhooksCard webhooks={mockWebhooks} />);

    expect(await screen.findAllByText('push')).toHaveLength(2);
    expect(screen.getByText('pull_request')).toBeInTheDocument();
    expect(screen.getByText('release')).toBeInTheDocument();
  });

  it('truncates long URLs', () => {
    const longUrlWebhook: Webhook[] = [
      {
        id: 4,
        name: 'Long URL Hook',
        url: 'https://example.com/very/long/webhook/url/that/should/be/truncated',
        events: ['push'],
        active: true,
      },
    ];

    renderWithProviders(<WebhooksCard webhooks={longUrlWebhook} />);

    expect(screen.getByText(/https:\/\/example\.com\/very\/long\/webhook\/ur\.\.\./)).toBeInTheDocument();
  });

  it('shows empty state when no webhooks', () => {
    renderWithProviders(<WebhooksCard webhooks={[]} />);

    expect(screen.getByText('No webhooks configured')).toBeInTheDocument();
    expect(screen.getByText('0 active')).toBeInTheDocument();
  });

  it('displays +N indicator for more than 3 events', () => {
    const manyEventsWebhook: Webhook[] = [
      {
        id: 5,
        name: 'Many Events Hook',
        url: 'https://example.com/webhook',
        events: ['push', 'pull_request', 'release', 'issues', 'fork'],
        active: true,
      },
    ];

    renderWithProviders(<WebhooksCard webhooks={manyEventsWebhook} />);

    expect(screen.getByText('+2')).toBeInTheDocument();
  });
});
