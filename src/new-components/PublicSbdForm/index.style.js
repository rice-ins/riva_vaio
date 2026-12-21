import { styled, alpha } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BORDER_RADIUS, BREAKPOINTS } from '@src/styles/config';

export const StyledPublicSbdForm = styled('form')`
  display: flex;
  flex-direction: column;

  .sbd-label {
    font-size: 15px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .sbd-row {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 8px;
  }

  .sbd-input {
    flex: 1;
    min-width: 0;
    height: 56px;
    padding: 0 18px;
    box-sizing: border-box;
    border: 1.5px solid ${COLOR.light};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
    color: ${COLOR.text};
    font-family: inherit;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.08em;
    font-variant-numeric: tabular-nums;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  .sbd-input::placeholder {
    color: ${COLOR.textSecondary};
    opacity: 0.6;
    font-weight: 500;
    letter-spacing: 0.02em;
    font-size: 16px;
  }

  .sbd-input:hover {
    border-color: ${COLOR.textSecondary};
  }

  .sbd-input:focus {
    outline: none;
    border-color: ${COLOR.secondary};
    box-shadow: 0 0 0 4px ${alpha(COLOR.secondary, 0.2)};
  }

  .sbd-input-error,
  .sbd-input-error:hover {
    border-color: ${COLOR.error};
  }

  .sbd-submit {
    height: 56px;
    white-space: nowrap;
  }

  .sbd-hint,
  .sbd-error {
    min-height: 22px;
    margin: 10px 0 0;
    font-size: 14px;
    line-height: 1.55;
  }

  .sbd-hint {
    color: ${COLOR.textSecondary};
  }

  .sbd-error {
    font-weight: 600;
    color: ${COLOR.error};
  }

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .sbd-row {
      flex-direction: row;
    }

    .sbd-submit {
      min-width: 168px;
    }
  }
`;
