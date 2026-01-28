import React from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import StorageIcon from '@mui/icons-material/Storage';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import { formatFileSize, formatNumber } from '../../utils/formatters';

interface StatsCardProps {
  size: number;
  numberOfFiles: number;
}

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon, label, value }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      p: 2,
      borderRadius: 1,
      backgroundColor: 'rgba(88, 166, 255, 0.05)',
      border: '1px solid',
      borderColor: 'divider',
    }}
  >
    <Box sx={{ color: 'primary.main', mb: 1 }}>{icon}</Box>
    <Typography variant="h3" sx={{ mb: 0.5 }}>
      {value}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
  </Box>
);

export const StatsCard: React.FC<StatsCardProps> = ({ size, numberOfFiles }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <BarChartIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h4">Statistics</Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <StatItem icon={<StorageIcon />} label="Repository Size" value={formatFileSize(size)} />
          </Grid>
          <Grid item xs={6}>
            <StatItem icon={<InsertDriveFileIcon />} label="Total Files" value={formatNumber(numberOfFiles)} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
