import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Link,
} from '@mui/material';
import WebhookIcon from '@mui/icons-material/Webhook';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { Webhook } from '@/graphql/__generated__/graphql.ts';

interface WebhooksCardProps {
  webhooks: Webhook[];
}

export const WebhooksCard: React.FC<WebhooksCardProps> = ({ webhooks }) => {
  const activeWebhooks = webhooks.filter((webhook) => webhook.active);

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WebhookIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h4">Active Webhooks</Typography>
          </Box>
          <Chip
            label={`${activeWebhooks.length} active`}
            size="small"
            sx={{
              backgroundColor: activeWebhooks.length > 0 ? 'rgba(63, 185, 80, 0.2)' : 'rgba(139, 148, 158, 0.2)',
              color: activeWebhooks.length > 0 ? 'success.main' : 'text.secondary',
            }}
          />
        </Box>

        {webhooks.length > 0 ? (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>URL</TableCell>
                  <TableCell>Events</TableCell>
                  <TableCell align="center">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {webhooks.map((webhook) => (
                  <TableRow key={webhook.id}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {webhook.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={webhook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          color: 'primary.main',
                          textDecoration: 'none',
                          fontSize: '0.75rem',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {webhook.url.length > 40 ? `${webhook.url.substring(0, 40)}...` : webhook.url}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {webhook.events.slice(0, 3).map((event) => (
                          <Chip
                            key={event}
                            label={event}
                            size="small"
                            sx={{
                              fontSize: '0.625rem',
                              height: 20,
                              backgroundColor: 'rgba(88, 166, 255, 0.1)',
                              color: 'primary.main',
                            }}
                          />
                        ))}
                        {webhook.events.length > 3 && (
                          <Chip
                            label={`+${webhook.events.length - 3}`}
                            size="small"
                            sx={{
                              fontSize: '0.625rem',
                              height: 20,
                              backgroundColor: 'rgba(139, 148, 158, 0.2)',
                              color: 'text.secondary',
                            }}
                          />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      {webhook.active ? (
                        <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                      ) : (
                        <CancelIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 4,
              backgroundColor: 'rgba(139, 148, 158, 0.05)',
              borderRadius: 1,
              border: '1px dashed',
              borderColor: 'divider',
            }}
          >
            <WebhookIcon sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body1" color="text.secondary">
              No webhooks configured
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
