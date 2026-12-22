import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';

export const StyledAdminCertificates = styled('div')`
  .certificates-list,
  .certificates-generate + * {
    margin-top: 20px;
  }

  .generate-template {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid ${COLOR.border};
  }

  .generate-template-name {
    min-width: 0;
    font-size: 14px;
    font-weight: 600;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .generate-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .generate-controls .MuiToggleButton-root {
    padding: 6px 14px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    text-transform: none;
    color: ${COLOR.textSecondary};
  }

  .generate-controls .MuiToggleButton-root.Mui-selected {
    background-color: ${COLOR.primary40};
    color: ${COLOR.text};
  }

  .generate-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .generate-note {
    margin: 10px 0 0;
    font-size: 13px;
    color: ${COLOR.error};
  }

  .generate-progress-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .upload-rule {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    margin-bottom: 12px;
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.text};
  }

  .upload-rule code,
  .cell-code {
    padding: 2px 8px;
    border-radius: 6px;
    background-color: ${COLOR.backgroundDefault};
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 13px;
    font-weight: 600;
  }

  .upload-rule-example {
    color: ${COLOR.textSecondary};
  }

  .upload-alert {
    margin-top: 12px;
  }

  .upload-rejected {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  .upload-file-name {
    font-weight: 700;
    overflow-wrap: anywhere;
  }

  .upload-queue {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 12px;
    padding: 12px 14px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
  }

  .upload-queue-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 14px;
    color: ${COLOR.text};
  }

  .upload-queue-text span {
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .upload-queue-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .upload-progress {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 12px;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .upload-result {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid ${COLOR.border};
  }

  .upload-result-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .upload-result-header h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .upload-result-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
    margin-top: 16px;
  }

  .upload-result-grid section {
    min-width: 0;
  }

  .upload-result-grid h4 {
    margin: 0 0 8px;
    font-size: 14px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .upload-result-list {
    max-height: 280px;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    list-style: none;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
  }

  .upload-result-list li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    padding: 8px 12px;
    border-bottom: 1px solid ${COLOR.border};
    font-size: 13px;
    line-height: 1.5;
    color: ${COLOR.text};
  }

  .upload-result-list li:last-of-type {
    border-bottom: none;
  }

  .upload-result-reason,
  .upload-result-name {
    flex: 1;
    min-width: 120px;
    color: ${COLOR.textSecondary};
  }

  .upload-result-empty {
    margin: 0;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .certificates-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    padding: 4px 20px 12px;
  }

  .certificates-toolbar .MuiToggleButton-root {
    padding: 6px 14px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    text-transform: none;
    color: ${COLOR.textSecondary};
  }

  .certificates-toolbar .MuiToggleButton-root.Mui-selected {
    background-color: ${COLOR.primary40};
    color: ${COLOR.text};
  }

  .certificates-search {
    flex: 1 1 240px;
    max-width: 360px;
  }

  .certificates-total {
    margin-left: auto;
    font-size: 13px;
    color: ${COLOR.textSecondary};
    white-space: nowrap;
  }

  .cell-strong {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;
