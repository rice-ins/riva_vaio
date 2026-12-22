import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import {
  BORDER_RADIUS,
  BOX_SHADOW,
  HEADING_FONT_FAMILY,
} from '@src/styles/config';

export const StyledAdminLogin = styled('div')`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  box-sizing: border-box;

  .admin-login-card {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 400px;
    padding: 32px;
    box-sizing: border-box;
    background-color: ${COLOR.white};
    border-radius: ${BORDER_RADIUS};
    box-shadow: ${BOX_SHADOW};
  }

  .admin-login-title {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 24px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .admin-login-description {
    margin-top: -8px;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  /* Lồng trong .admin-login-card để thắng màu sx của Button variant text. */
  .admin-login-card .admin-login-back {
    align-self: center;
    margin-top: -8px;
    color: ${COLOR.textSecondary};
    font-weight: 600;
  }

  .admin-login-card .admin-login-back:hover {
    color: ${COLOR.text};
  }
`;
