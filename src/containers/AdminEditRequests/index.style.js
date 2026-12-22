import { alpha, styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BUTTON_RADIUS } from '@src/styles/config';

export const StyledAdminEditRequests = styled('div')`
  .requests-tabs {
    min-height: 44px;
    margin-top: -12px;
    padding: 0 8px;
    border-bottom: 1px solid ${COLOR.border};
  }

  .requests-tabs .MuiTab-root {
    min-height: 44px;
    padding: 10px 14px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    text-transform: none;
    color: ${COLOR.textSecondary};
  }

  .requests-tabs .Mui-selected {
    color: ${COLOR.text};
  }

  .requests-tab {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .requests-tab-count {
    min-width: 22px;
    padding: 0 7px;
    box-sizing: border-box;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.backgroundDefault};
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
    color: ${COLOR.text};
  }

  .Mui-selected .requests-tab-count {
    background-color: ${COLOR.primary};
  }

  .requests-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 20px 12px;
  }

  .requests-search {
    flex: 1 1 260px;
    max-width: 380px;
  }

  .cell-strong {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .cell-actions {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`;

export const StyledEditRequestDetail = styled('div')`
  display: flex;
  flex-direction: column;
  width: min(640px, 100vw);
  height: 100%;

  .detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 12px 16px 24px;
    border-bottom: 1px solid ${COLOR.border};
  }

  .detail-heading {
    min-width: 0;
  }

  .detail-title {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.4;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .detail-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 12px;
    margin-top: 4px;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  .detail-meta strong {
    color: ${COLOR.text};
  }

  .detail-body {
    flex: 1;
    padding: 16px 24px 24px;
    overflow-y: auto;
  }

  .detail-facts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    margin: 0 0 16px;
  }

  .detail-facts dt {
    font-size: 12px;
    color: ${COLOR.textSecondary};
  }

  .detail-facts dd {
    margin: 2px 0 0;
    font-size: 14px;
    font-weight: 600;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .detail-alert {
    margin-bottom: 16px;
  }

  .detail-section-title {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .detail-section-description {
    margin: 4px 0 12px;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .detail-compare {
    overflow-x: auto;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
  }

  .detail-compare table {
    width: 100%;
    min-width: 460px;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 14px;
  }

  .detail-compare th,
  .detail-compare td {
    padding: 10px 12px;
    border-bottom: 1px solid ${COLOR.border};
    text-align: left;
    vertical-align: top;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .detail-compare tr:last-of-type th,
  .detail-compare tr:last-of-type td {
    border-bottom: none;
  }

  .detail-compare thead th {
    background-color: ${COLOR.background};
    font-size: 12px;
    font-weight: 700;
    color: ${COLOR.textSecondary};
  }

  .detail-compare thead th:first-of-type {
    width: 30%;
  }

  .detail-compare tbody th {
    font-weight: 600;
    color: ${COLOR.textSecondary};
  }

  .compare-changed {
    background-color: ${alpha(COLOR.warning, 0.1)};
  }

  .compare-changed th {
    color: ${COLOR.text};
  }

  .compare-flag {
    display: block;
    width: fit-content;
    margin-top: 4px;
    padding: 0 8px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.warning};
    font-size: 11px;
    font-weight: 700;
    line-height: 18px;
    color: ${COLOR.text};
  }

  .compare-before {
    color: ${COLOR.textSecondary};
    text-decoration: line-through;
  }

  .compare-after {
    font-weight: 700;
    color: ${COLOR.text};
  }

  .detail-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 24px;
    border-top: 1px solid ${COLOR.border};
    background-color: ${COLOR.white};
  }
`;
