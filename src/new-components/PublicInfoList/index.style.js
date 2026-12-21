import { styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BREAKPOINTS, BUTTON_RADIUS } from '@src/styles/config';

export const StyledPublicInfoList = styled('dl')`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px 24px;
  margin: 0;

  .info-item {
    min-width: 0;
  }

  .info-label {
    font-size: 13px;
    font-weight: 600;
    color: ${COLOR.textSecondary};
  }

  .info-value {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    margin: 2px 0 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.5;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .info-badge {
    padding: 2px 10px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${TRANSPARENT_COLOR.primary};
    border: 1px solid ${COLOR.primary};
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
  }

  @media (min-width: ${BREAKPOINTS.SM}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    .info-item-wide {
      grid-column: 1 / -1;
    }
  }
`;
