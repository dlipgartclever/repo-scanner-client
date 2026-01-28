import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import PersonIcon from '@mui/icons-material/Person';

interface InfoCardProps {
  name: string;
  owner: string;
  isPrivate: boolean;
}

export const InfoCard: React.FC<InfoCardProps> = ({ name, owner, isPrivate }) => {
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <InfoIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h4">Info</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Repository Name
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {name}
            </Typography>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Owner
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PersonIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              <Typography variant="body1">{owner}</Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Visibility
            </Typography>
            <Chip
              icon={isPrivate ? <LockIcon /> : <LockOpenIcon />}
              label={isPrivate ? 'Private' : 'Public'}
              size="small"
              sx={{
                backgroundColor: 'transparent',
                color: isPrivate ? 'warning.main' : 'success.main',
                border: '1px solid',
                borderColor: isPrivate ? 'warning.main' : 'success.main',
                '& .MuiChip-icon': {
                  color: 'inherit',
                },
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
