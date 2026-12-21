import { styled } from '@mui/material/styles';
import { Dialog } from '@mui/material';
import { COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';

// Khung Dialog dùng chung cho mọi hộp thoại của trang admin.
export const StyledAdminDialog = styled(Dialog)`
  .MuiDialog-paper {
    margin: 16px;
    width: calc(100% - 32px);
    border-radius: ${BORDER_RADIUS};
  }

  .MuiDialogTitle-root {
    padding: 20px 24px 8px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.4;
    color: ${COLOR.text};
  }

  .MuiDialogContent-root {
    padding: 8px 24px 16px;
  }

  .MuiDialogActions-root {
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 24px 20px;
  }

  .MuiDialogActions-root > :not(:first-of-type) {
    margin-left: 0;
  }

  .dialog-text {
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .dialog-text p {
    margin: 0 0 8px;
  }

  .dialog-text p:last-child {
    margin-bottom: 0;
  }

  .dialog-text a {
    font-weight: 700;
    color: ${COLOR.link};
  }

  .dialog-muted {
    color: ${COLOR.textSecondary};
  }

  .dialog-alert {
    margin-top: 12px;
  }
`;
