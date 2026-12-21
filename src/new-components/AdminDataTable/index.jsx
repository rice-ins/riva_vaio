import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Checkbox,
  LinearProgress,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
} from '@mui/material';
import {
  ErrorOutlineRounded as ErrorIcon,
  InboxOutlined as EmptyIcon,
} from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import { StyledAdminDataTable } from './index.style';

const ROWS_PER_PAGE_OPTIONS = [10, 20, 50, 100];
const SKELETON_ROWS = 6;

const cellClass = (column) =>
  [
    column.nowrap === false ? 'cell-wrap' : '',
    column.sticky ? 'cell-sticky' : '',
    column.className || '',
  ]
    .filter(Boolean)
    .join(' ');

// Bảng dữ liệu phân trang phía server cho trang admin.
// - columns: [{ key, label, render(row), align, minWidth, nowrap, sticky }]
// - Trạng thái: đang tải (khung xương lần đầu, thanh tiến trình khi tải lại),
//   lỗi (kèm nút thử lại), rỗng.
// - Bảng tự cuộn ngang trong khung khi màn hình hẹp.
// - selectable: thêm cột checkbox; chỉ chọn trong trang hiện tại.
const AdminDataTable = ({
  columns,
  rows = [],
  rowKey = 'id',
  loading = false,
  error = '',
  onRetry,
  emptyTitle,
  emptyDescription,
  emptyAction,
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  selectable = false,
  selectedIds = [],
  onSelectedChange,
  isRowSelectable = () => true,
  onRowClick,
  minWidth = 720,
  caption,
}) => {
  const { t } = useTranslation();

  const selectableRows = selectable ? rows.filter(isRowSelectable) : [];
  const selectedOnPage = selectableRows.filter((row) =>
    selectedIds.includes(row[rowKey]),
  );
  const allSelected =
    selectableRows.length > 0 &&
    selectedOnPage.length === selectableRows.length;

  const handleToggleAll = () => {
    const pageIds = selectableRows.map((row) => row[rowKey]);
    if (allSelected)
      onSelectedChange(selectedIds.filter((id) => !pageIds.includes(id)));
    else onSelectedChange(Array.from(new Set([...selectedIds, ...pageIds])));
  };

  const handleToggleRow = (id) => {
    if (selectedIds.includes(id))
      onSelectedChange(selectedIds.filter((item) => item !== id));
    else onSelectedChange([...selectedIds, id]);
  };

  const columnCount = columns.length + (selectable ? 1 : 0);
  const firstLoad = loading && rows.length === 0;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && rows.length === 0;
  const hasPagination = typeof total === 'number' && !!onPageChange;

  const renderBody = () => {
    if (firstLoad) {
      return Array.from({ length: SKELETON_ROWS }).map((_, rowIndex) => (
        // eslint-disable-next-line react/no-array-index-key
        <TableRow key={`skeleton-${rowIndex}`}>
          {Array.from({ length: columnCount }).map((__, cellIndex) => (
            // eslint-disable-next-line react/no-array-index-key
            <TableCell key={`skeleton-${rowIndex}-${cellIndex}`}>
              <Skeleton variant="text" />
            </TableCell>
          ))}
        </TableRow>
      ));
    }

    if (showError || showEmpty) {
      return (
        <TableRow>
          <TableCell colSpan={columnCount} className="table-state-cell">
            <div className="table-state" role={showError ? 'alert' : 'status'}>
              {showError ? (
                <ErrorIcon className="table-state-icon table-state-icon-error" />
              ) : (
                <EmptyIcon className="table-state-icon" />
              )}
              <div className="table-state-title">
                {showError ? error : emptyTitle || t('noData')}
              </div>
              {showEmpty && emptyDescription && (
                <div className="table-state-description">
                  {emptyDescription}
                </div>
              )}
              {showError && onRetry && (
                <AdminButton variant="outlined" onClick={onRetry}>
                  {t('adminRetry')}
                </AdminButton>
              )}
              {showEmpty && emptyAction}
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return rows.map((row) => {
      const id = row[rowKey];
      const canSelect = selectable && isRowSelectable(row);
      const selected = selectable && selectedIds.includes(id);
      return (
        <TableRow
          key={id}
          hover
          selected={selected}
          className={onRowClick ? 'row-clickable' : ''}
          onClick={onRowClick ? () => onRowClick(row) : undefined}
        >
          {selectable && (
            <TableCell padding="checkbox">
              <Checkbox
                size="small"
                color="secondary"
                checked={selected}
                disabled={!canSelect}
                onClick={(event) => event.stopPropagation()}
                onChange={() => handleToggleRow(id)}
                inputProps={{ 'aria-label': t('adminSelectRow') }}
              />
            </TableCell>
          )}
          {columns.map((column) => (
            <TableCell
              key={column.key}
              align={column.align}
              className={cellClass(column)}
              style={{ minWidth: column.minWidth, maxWidth: column.maxWidth }}
            >
              {column.render ? column.render(row) : row[column.key]}
            </TableCell>
          ))}
        </TableRow>
      );
    });
  };

  return (
    <StyledAdminDataTable aria-busy={loading}>
      <div className="table-progress">
        {loading && !firstLoad && <LinearProgress color="secondary" />}
      </div>
      <div className="table-scroll">
        <Table size="small" style={{ minWidth }} aria-label={caption}>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox">
                  <Checkbox
                    size="small"
                    color="secondary"
                    checked={allSelected}
                    indeterminate={selectedOnPage.length > 0 && !allSelected}
                    disabled={selectableRows.length === 0}
                    onChange={handleToggleAll}
                    inputProps={{ 'aria-label': t('adminSelectAllOnPage') }}
                  />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  align={column.align}
                  className={cellClass(column)}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody className={loading && !firstLoad ? 'body-reloading' : ''}>
            {renderBody()}
          </TableBody>
        </Table>
      </div>
      {hasPagination && (
        <TablePagination
          component="div"
          className="table-pagination"
          count={total}
          page={Math.max(0, Math.min(page - 1, Math.ceil(total / limit) - 1))}
          rowsPerPage={limit}
          rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
          labelRowsPerPage={t('adminRowsPerPage')}
          labelDisplayedRows={({ from, to, count }) =>
            t('adminDisplayedRows', { from, to, total: count })
          }
          onPageChange={(event, nextPage) => onPageChange(nextPage + 1)}
          onRowsPerPageChange={(event) =>
            onLimitChange(Number(event.target.value))
          }
        />
      )}
    </StyledAdminDataTable>
  );
};

export default AdminDataTable;
