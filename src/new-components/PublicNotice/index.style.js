import { styled, alpha } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';

export const StyledPublicNotice = styled('div')`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 1px solid ${COLOR.border};
  border-left-width: 4px;
  border-radius: ${BORDER_RADIUS};
  background-color: ${COLOR.white};
  color: ${COLOR.text};

  .notice-icon {
    flex-shrink: 0;
    margin-top: 1px;
    font-size: 22px;
    color: ${COLOR.textSecondary};
  }

  .notice-body {
    min-width: 0;
    flex: 1;
  }

  .notice-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.45;
  }

  .notice-text {
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
    overflow-wrap: anywhere;
  }

  .notice-title + .notice-text {
    margin-top: 4px;
  }

  .notice-text p {
    margin: 0;
  }

  .notice-text p + p {
    margin-top: 6px;
  }

  .notice-action {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 14px;
  }

  &.notice-info {
    border-color: ${alpha(COLOR.secondary, 0.35)};
    border-left-color: ${COLOR.secondary};
    background-color: ${TRANSPARENT_COLOR.secondary};

    .notice-icon {
      color: ${COLOR.link};
    }
  }

  &.notice-success {
    border-color: ${alpha(COLOR.success, 0.45)};
    border-left-color: ${COLOR.success};
    background-color: ${TRANSPARENT_COLOR.success};

    .notice-icon {
      color: ${COLOR.success};
    }
  }

  &.notice-warning {
    border-color: ${alpha(COLOR.warning, 0.5)};
    border-left-color: ${COLOR.warning};
    background-color: ${TRANSPARENT_COLOR.primary};

    .notice-icon {
      color: ${COLOR.text};
    }
  }

  &.notice-error {
    border-color: ${alpha(COLOR.error, 0.35)};
    border-left-color: ${COLOR.error};
    background-color: ${alpha(COLOR.error, 0.05)};

    .notice-icon {
      color: ${COLOR.error};
    }
  }

  &.notice-neutral {
    border-left-color: ${COLOR.light};
    background-color: ${COLOR.background};
  }
`;
