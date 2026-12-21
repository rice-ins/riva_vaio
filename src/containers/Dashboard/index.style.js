import { alpha, styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BORDER_RADIUS, BREAKPOINTS } from '@src/styles/config';

export const StyledDashboard = styled('div')`
  .dashboard-alert {
    margin-bottom: 16px;
    align-items: center;
  }

  .dashboard-tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 0 0 20px;
    padding: 0;
    list-style: none;
  }

  .dashboard-tile {
    display: flex;
    flex-direction: column;
    gap: 4px;
    height: 100%;
    padding: 16px 18px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
    color: ${COLOR.text};
    text-decoration: none;
    transition: border-color 0.15s;

    &:hover {
      border-color: ${COLOR.secondary};
    }

    &:focus-visible {
      outline: 2px solid ${COLOR.secondary};
      outline-offset: 2px;
    }
  }

  .dashboard-tile-highlight {
    border-color: ${COLOR.primary};
    background-color: ${TRANSPARENT_COLOR.primary};
  }

  .dashboard-tile-label {
    font-size: 13px;
    font-weight: 600;
    color: ${COLOR.textSecondary};
  }

  .dashboard-tile-value {
    font-size: 30px;
    font-weight: 700;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }

  .dashboard-tile-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: auto;
    padding-top: 4px;
    font-size: 13px;
    font-weight: 600;
    color: ${COLOR.link};

    svg {
      font-size: 16px;
    }
  }

  .dashboard-checklist-loading,
  .dashboard-checklist-empty {
    margin: 0;
    padding: 4px 20px 20px;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  .dashboard-checklist {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .dashboard-check {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    border-top: 1px solid ${COLOR.border};
  }

  .dashboard-check-icon {
    flex-shrink: 0;
    font-size: 22px;
    color: ${COLOR.light};
  }

  .dashboard-check-done .dashboard-check-icon {
    color: ${COLOR.success};
  }

  .dashboard-check-attention {
    background-color: ${alpha(COLOR.warning, 0.08)};
  }

  .dashboard-check-attention .dashboard-check-icon {
    color: ${COLOR.warning};
  }

  .dashboard-check-text {
    flex: 1;
    min-width: 0;
  }

  .dashboard-check-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    font-size: 14px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .dashboard-check-state {
    font-size: 12px;
    font-weight: 600;
    color: ${COLOR.textSecondary};
  }

  .dashboard-check-description {
    margin-top: 2px;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .dashboard-check-action {
    flex-shrink: 0;
  }

  @media (min-width: ${BREAKPOINTS.XL}px) {
    .dashboard-tiles {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
  }

  @media (max-width: ${BREAKPOINTS.SM}px) {
    .dashboard-tiles {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dashboard-check {
      flex-wrap: wrap;
    }

    .dashboard-check-action {
      margin-left: 34px;
    }
  }
`;
