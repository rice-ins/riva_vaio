import { styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';

export const StyledAdminDataTable = styled('div')`
  min-width: 0;

  .table-progress {
    height: 4px;
  }

  /* Bảng rộng hơn khung thì cuộn ngang trong khung, không đẩy vỡ trang. */
  .table-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .MuiTableCell-root {
    padding: 10px 12px;
    border-bottom: 1px solid ${COLOR.border};
    font-family: inherit;
    font-size: 14px;
    line-height: 1.45;
    color: ${COLOR.text};
    white-space: nowrap;
  }

  .MuiTableCell-root:first-of-type {
    padding-left: 20px;
  }

  .MuiTableCell-root:last-of-type {
    padding-right: 20px;
  }

  .MuiTableCell-paddingCheckbox {
    width: 44px;
    padding: 0 0 0 10px;
  }

  .MuiTableCell-head {
    background-color: ${COLOR.background};
    border-top: 1px solid ${COLOR.border};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: ${COLOR.textSecondary};
  }

  .cell-wrap {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  /* Cột thao tác ghim bên phải để luôn bấm được khi cuộn ngang. */
  .cell-sticky {
    position: sticky;
    right: 0;
    background-color: ${COLOR.white};
    box-shadow: -1px 0 0 ${COLOR.border};
  }

  .MuiTableCell-head.cell-sticky {
    background-color: ${COLOR.background};
  }

  .MuiTableRow-hover:hover {
    background-color: ${TRANSPARENT_COLOR.dark};
  }

  .MuiTableRow-root.Mui-selected,
  .MuiTableRow-root.Mui-selected:hover {
    background-color: ${TRANSPARENT_COLOR.secondary};
  }

  .row-clickable {
    cursor: pointer;
  }

  .body-reloading {
    opacity: 0.55;
  }

  .table-state-cell {
    white-space: normal;
    border-bottom: none;
  }

  .table-state {
    position: sticky;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    max-width: min(520px, 80vw);
    margin: 0 auto;
    padding: 40px 16px;
    text-align: center;
  }

  .table-state-icon {
    font-size: 36px;
    color: ${COLOR.light};
  }

  .table-state-icon-error {
    color: ${COLOR.error};
  }

  .table-state-title {
    font-size: 15px;
    font-weight: 600;
    color: ${COLOR.text};
  }

  .table-state-description {
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .table-pagination {
    border-top: 1px solid ${COLOR.border};
    color: ${COLOR.textSecondary};
  }

  .table-pagination .MuiTablePagination-toolbar {
    flex-wrap: wrap;
    justify-content: flex-end;
    min-height: 52px;
    padding: 0 12px;
  }

  .table-pagination .MuiTablePagination-spacer {
    display: none;
  }

  .table-pagination .MuiTablePagination-selectLabel,
  .table-pagination .MuiTablePagination-displayedRows {
    font-family: inherit;
    font-size: 13px;
  }
`;
