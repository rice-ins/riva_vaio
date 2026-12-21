import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { HEADING_FONT_FAMILY } from '@src/styles/config';

export const StyledAdminPageHeader = styled('header')`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 20px;

  .page-header-text {
    min-width: 0;
    flex: 1 1 280px;
  }

  .page-header-title {
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 26px;
    font-weight: 600;
    line-height: 1.25;
    color: ${COLOR.text};
  }

  .page-header-description {
    margin: 6px 0 0;
    max-width: 72ch;
    font-size: 14px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .page-header-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
`;
