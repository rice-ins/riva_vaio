import React from 'react';
import { Box } from '@mui/material';
import { StyledNoData } from './index.style';

const NoData = ({ children, height, noDataText }) => (
  <Box width="100%" margin="auto">
    <StyledNoData height={height}>
      {children}
      {noDataText && <div className="no-data-text">{noDataText}</div>}
    </StyledNoData>
  </Box>
);

export default NoData;
