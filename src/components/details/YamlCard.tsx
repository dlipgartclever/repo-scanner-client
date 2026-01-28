import React, { useState } from 'react';
import { Card, CardContent, Typography, Box, IconButton, Tooltip, Snackbar } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DescriptionIcon from '@mui/icons-material/Description';
import { Maybe } from '@/graphql/__generated__/graphql.ts';

interface YamlCardProps {
  content: Maybe<string | undefined>;
}

export const YamlCard: React.FC<YamlCardProps> = ({ content }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = async (): Promise<void> => {
    if (content) {
      try {
        await navigator.clipboard.writeText(content);
        setCopySuccess(true);
      } catch {
        console.error('Failed to copy content');
      }
    }
  };

  const handleCloseSnackbar = (): void => {
    setCopySuccess(false);
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CodeIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h4">YAML Content</Typography>
          </Box>
          {content && (
            <Tooltip title="Copy to clipboard">
              <IconButton size="small" onClick={handleCopy} sx={{ color: 'text.secondary' }}>
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {content ? (
          <Box
            sx={{
              backgroundColor: '#0d1117',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
              p: 2,
              overflow: 'auto',
              maxHeight: 400,
            }}
          >
            <pre
              style={{
                margin: 0,
                fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
                fontSize: '0.8125rem',
                lineHeight: 1.6,
                color: '#c9d1d9',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {content}
            </pre>
          </Box>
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
            <DescriptionIcon sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body1" color="text.secondary">
              No YAML file found in this repository
            </Typography>
          </Box>
        )}

        <Snackbar
          open={copySuccess}
          autoHideDuration={2000}
          onClose={handleCloseSnackbar}
          message="Copied to clipboard"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />
      </CardContent>
    </Card>
  );
};
