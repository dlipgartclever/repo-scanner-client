import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  Box,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import StorageIcon from '@mui/icons-material/Storage';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import { formatFileSize } from '../../utils/formatters';
import { Repository } from '@/graphql/__generated__/graphql.ts';

interface RepositoryTableProps {
  repositories: Repository[];
}

export const RepositoryTable: React.FC<RepositoryTableProps> = ({ repositories }) => {
  const navigate = useNavigate();

  const handleViewDetails = (repoName: string, owner: string): void => {
    navigate(`/repositories/${encodeURIComponent(repoName)}/${encodeURIComponent(owner)}`);
  };

  if (repositories.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <StorageIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h3" color="text.secondary">
          No repositories found
        </Typography>
        <Typography variant="body1" color="text.secondary">
          There are no repositories available with the provided token.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ backgroundColor: 'background.paper' }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Repository Name</TableCell>
            <TableCell>Owner</TableCell>
            <TableCell align="right">Size</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {repositories.map((repo) => (
            <TableRow
              key={`${repo.owner}-${repo.name}`}
              sx={{
                cursor: 'pointer',
                '&:hover': { backgroundColor: 'action.hover' },
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleViewDetails(repo.name, repo.owner);
              }}
            >
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <StorageIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {repo.name}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body1" color="text.secondary">
                    {repo.owner}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell align="right">
                <Typography variant="body2" color="text.secondary">
                  {formatFileSize(repo.size)}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Tooltip title="View Details">
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetails(repo.name, repo.owner);
                    }}
                    sx={{ color: 'primary.main' }}
                  >
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
