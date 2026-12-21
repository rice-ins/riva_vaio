import { alpha, styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';
import { StyledAdminDialog } from '@src/new-components/AdminConfirmDialog/index.style';

export const StyledAdminImportDialog = styled(StyledAdminDialog)`
  .import-steps {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .import-steps li {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .import-step-index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: ${COLOR.backgroundDefault};
    font-size: 12px;
    font-weight: 700;
  }

  .import-step-active {
    font-weight: 700;
    color: ${COLOR.text};
  }

  .import-step-active .import-step-index {
    background-color: ${COLOR.primary};
  }

  .import-guide {
    margin-bottom: 16px;
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.text};
  }

  .import-guide p {
    margin: 0 0 8px;
  }

  .import-guide ul {
    margin: 8px 0 0;
    padding-left: 20px;
    color: ${COLOR.textSecondary};
    font-size: 13px;
  }

  /* Dòng tiêu đề mẫu: cuộn ngang để admin so với file Excel. */
  .import-headers {
    display: flex;
    overflow-x: auto;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
  }

  .import-headers span {
    flex-shrink: 0;
    padding: 6px 12px;
    border-right: 1px solid ${COLOR.border};
    background-color: ${COLOR.background};
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }

  .import-headers span:last-of-type {
    border-right: none;
  }

  .import-headers .import-header-required::after {
    content: ' *';
    color: ${COLOR.error};
  }

  .import-file {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 12px 0;
    font-size: 14px;
    color: ${COLOR.text};
  }

  .import-file-name {
    min-width: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .import-file-size {
    flex-shrink: 0;
    color: ${COLOR.textSecondary};
  }

  .import-options {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;
  }

  .import-option {
    margin-top: 12px;
    padding: 12px 14px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
  }

  .import-option .MuiFormControlLabel-label {
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
  }

  .import-option-description {
    margin: 4px 0 0;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .import-summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 8px;
    margin: 0 0 12px;
  }

  .import-summary-item {
    padding: 10px 12px;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
    background-color: ${COLOR.white};
  }

  .import-summary-item dt {
    font-size: 12px;
    color: ${COLOR.textSecondary};
  }

  .import-summary-item dd {
    margin: 2px 0 0;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.3;
    font-variant-numeric: tabular-nums;
    color: ${COLOR.text};
  }

  .import-summary-success {
    background-color: ${TRANSPARENT_COLOR.success};
    border-color: transparent;
  }

  .import-summary-warning {
    background-color: ${alpha(COLOR.warning, 0.14)};
    border-color: transparent;
  }

  .import-summary-error {
    background-color: ${TRANSPARENT_COLOR.error};
    border-color: transparent;
  }

  .import-alert {
    margin-top: 12px;
  }

  .import-errors {
    max-height: 280px;
    margin-top: 12px;
    overflow: auto;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
  }

  .import-errors table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  .import-errors th {
    position: sticky;
    top: 0;
    background-color: ${COLOR.background};
    font-weight: 700;
    color: ${COLOR.textSecondary};
  }

  .import-errors th,
  .import-errors td {
    padding: 8px 12px;
    border-bottom: 1px solid ${COLOR.border};
    text-align: left;
    white-space: nowrap;
  }

  .import-errors .import-error-message {
    width: 100%;
    white-space: normal;
  }

  .import-note {
    margin: 8px 0 0;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .import-kept {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    max-height: 120px;
    margin-top: 8px;
    overflow-y: auto;
  }

  .import-kept span {
    padding: 2px 8px;
    border-radius: 6px;
    background-color: ${COLOR.backgroundDefault};
    font-size: 12px;
    font-weight: 600;
  }

  .import-done {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    font-size: 15px;
    font-weight: 600;
    color: ${COLOR.text};
  }

  .import-done svg {
    color: ${COLOR.success};
  }

  .import-progress {
    margin-top: 12px;
  }
`;
