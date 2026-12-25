import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { StyledAdminDialog } from '@src/new-components/AdminConfirmDialog/index.style';

export const StyledAdminCandidates = styled('div')`
  .candidates-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    padding: 8px 20px 12px;
  }

  .filter-search {
    flex: 1 1 260px;
    max-width: 380px;
  }

  .filter-region {
    flex: 0 1 190px;
    min-width: 160px;
  }

  .filter-select {
    flex: 0 1 190px;
    min-width: 160px;
  }

  .candidates-total {
    margin-left: auto;
    font-size: 13px;
    color: ${COLOR.textSecondary};
    white-space: nowrap;
  }

  .cell-strong {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .cell-muted {
    color: ${COLOR.textSecondary};
  }
`;

export const StyledCandidateEditDialog = styled(StyledAdminDialog)`
  .edit-sbd {
    margin: 0 0 16px;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  .edit-sbd strong {
    color: ${COLOR.text};
  }

  .edit-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .edit-full {
    grid-column: 1 / -1;
  }

  .edit-switch {
    grid-column: 1 / -1;
    padding: 10px 14px;
    border: 1px solid ${COLOR.border};
    border-radius: 8px;
  }

  .edit-switch .MuiFormControlLabel-label {
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
  }

  .edit-switch-description {
    margin: 2px 0 0;
    font-size: 13px;
    line-height: 1.5;
    color: ${COLOR.textSecondary};
  }

  @media (max-width: 600px) {
    .edit-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

export const StyledCandidateExportDialog = styled(StyledAdminDialog)`
  .export-text {
    margin: 0 0 8px;
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .export-all {
    display: flex;
    margin-right: 0;
    padding-bottom: 4px;
    border-bottom: 1px solid ${COLOR.border};
  }

  .export-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
    padding-top: 4px;
  }

  .MuiFormControlLabel-root {
    margin-right: 0;
  }

  .MuiFormControlLabel-label {
    font-family: inherit;
    font-size: 14px;
    color: ${COLOR.text};
  }

  .export-all .MuiFormControlLabel-label {
    font-weight: 700;
  }

  .export-hint {
    min-height: 20px;
    margin: 8px 0 0;
    font-size: 13px;
    color: ${COLOR.error};
  }

  @media (max-width: 400px) {
    .export-fields {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
