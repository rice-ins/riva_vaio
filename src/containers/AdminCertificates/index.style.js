import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { StyledAdminDialog } from '@src/new-components/AdminConfirmDialog/index.style';

export const StyledAdminCertificates = styled('div')`
  .certificates-list,
  .certificates-generate + * {
    margin-top: 20px;
  }

  .generate-template {
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid ${COLOR.border};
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

  .cell-code {
    padding: 2px 8px;
    border-radius: 6px;
    background-color: ${COLOR.backgroundDefault};
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 13px;
    font-weight: 600;
  }

  .generate-alert {
    margin-top: 12px;
  }

  .generate-rejected {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  .generate-file-name {
    font-weight: 700;
    overflow-wrap: anywhere;
  }

  .generate-progress {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 12px;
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

  .cell-stale {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .cell-strong {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

// Nút chọn phôi dùng ở cả khối Tạo chứng chỉ và hộp thoại Tạo lại giấy.
export const StyledCertificateTemplatePicker = styled('div')`
  .template-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }

  .template-name {
    min-width: 0;
    font-size: 14px;
    font-weight: 600;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .template-alert {
    margin-top: 12px;
  }
`;

export const StyledCertificateRegenerateDialog = styled(StyledAdminDialog)`
  .regen-text {
    margin: 0 0 16px;
  }

  .regen-template {
    margin-bottom: 12px;
  }

  .regen-progress {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 12px;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .regen-preview {
    display: block;
    width: 100%;
    height: 60vh;
    margin-top: 12px;
    border: 1px solid ${COLOR.border};
    border-radius: 6px;
  }
`;
