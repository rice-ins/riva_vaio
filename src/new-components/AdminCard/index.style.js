import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';

export const StyledAdminCard = styled('section', {
  shouldForwardProp: (prop) => prop !== 'flush',
})`
  min-width: 0;
  background-color: ${COLOR.white};
  border: 1px solid ${COLOR.border};
  border-radius: ${BORDER_RADIUS};

  .admin-card-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px 16px;
    padding: 16px 20px 0;
  }

  .admin-card-heading {
    min-width: 0;
    flex: 1 1 240px;
  }

  .admin-card-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.4;
    color: ${COLOR.text};
  }

  .admin-card-description {
    margin: 4px 0 0;
    max-width: 72ch;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .admin-card-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .admin-card-body {
    padding: ${({ flush }) => (flush ? '12px 0 0' : '16px 20px 20px')};
  }
`;
