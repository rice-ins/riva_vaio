import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Alert, InputAdornment, Tab, Tabs, TextField } from '@mui/material';
import {
  DoneAllRounded as ApproveIcon,
  FileDownloadOutlined as ExportIcon,
  SearchRounded as SearchIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import { PAGINATION_LIMIT } from '@src/constants';
import ROUTE from '@src/constants/route';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import AdminDataTable from '@src/new-components/AdminDataTable';
import AdminPageHeader from '@src/new-components/AdminPageHeader';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import useAdminList from '@src/hooks/useAdminList';
import useAdminNotify from '@src/hooks/useAdminNotify';
import useDebounce from '@src/hooks/useDebounce';
import { getApiError } from '@src/utils/apiError';
import { formatDateTime } from '@src/utils/adminDate';
import { saveBlobResponse } from '@src/utils/adminFile';
import ApproveResultDialog from './ApproveResultDialog';
import RegistrationDetailDrawer from './RegistrationDetailDrawer';
import RejectDialog from './RejectDialog';
import { STATUS, STATUS_TONE, getSubmittedAt } from './helpers';
import { StyledAdminRegistrations } from './index.style';

const TABS = [STATUS.PENDING, STATUS.APPROVED, STATUS.REJECTED, 'all'];

const AdminRegistrations = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { getErrorText, notifyError, notify } = useAdminNotify();

  const [tab, setTab] = useState(() => {
    const status = new URLSearchParams(location.search).get('status');
    return TABS.includes(status) ? status : STATUS.PENDING;
  });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(PAGINATION_LIMIT);
  const [selectedIds, setSelectedIds] = useState([]);

  const [counts, setCounts] = useState(null);
  const [prefix, setPrefix] = useState(null); // null: chưa biết
  const [detail, setDetail] = useState(null);
  const [approving, setApproving] = useState(null); // danh sách đăng ký chờ xác nhận
  const [approveBusy, setApproveBusy] = useState(false);
  const [approveError, setApproveError] = useState('');
  const [prefixRequired, setPrefixRequired] = useState(false);
  const [approveResult, setApproveResult] = useState(null);
  const [rejecting, setRejecting] = useState(null);
  const [exporting, setExporting] = useState(false);

  const debouncedSearch = useDebounce(search.trim());
  const filters = {
    status: tab === 'all' ? '' : tab,
    search: debouncedSearch,
  };

  const { items, total, loading, error, reload } = useAdminList(
    apis.admin.getRegistrations,
    { ...filters, page, limit },
  );

  // Số trên các tab và mã SBD vòng 2: không chặn danh sách nếu tải lỗi.
  const loadMeta = useCallback(async () => {
    try {
      const [statsResponse, settingsResponse] = await Promise.all([
        apis.admin.getStats(),
        apis.admin.getSettings(),
      ]);
      setCounts(statsResponse.result.registrations || {});
      setPrefix(settingsResponse.result.sbdPrefix || '');
    } catch (requestError) {
      // Bỏ qua: tab vẫn dùng được, chỉ thiếu số đếm.
    }
  }, []);

  useEffect(() => {
    loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    setPage(1);
  }, [tab, debouncedSearch]);

  // Lựa chọn chỉ có nghĩa trong trang đang xem.
  useEffect(() => {
    setSelectedIds([]);
  }, [tab, debouncedSearch, page, limit]);

  useEffect(() => {
    if (!loading && !error && items.length === 0 && total > 0 && page > 1)
      setPage(Math.max(1, Math.ceil(total / limit)));
  }, [loading, error, items, total, page, limit]);

  const refresh = () => {
    setSelectedIds([]);
    reload();
    loadMeta();
  };

  const selectedRows = items.filter((row) => selectedIds.includes(row.id));

  const openApprove = (rows) => {
    setApproveError('');
    setPrefixRequired(false);
    setApproving(rows);
  };

  const handleApprove = async () => {
    setApproveBusy(true);
    setApproveError('');
    setPrefixRequired(false);
    try {
      const { result } = await apis.admin.approveRegistrations(
        approving.map((row) => row.id),
      );
      setApproveResult({ ...result, rows: approving });
      setApproving(null);
      setDetail(null);
      refresh();
    } catch (requestError) {
      if (getApiError(requestError).errorCode === 'SBD_PREFIX_REQUIRED') {
        setPrefixRequired(true);
        setPrefix('');
      } else {
        setApproveError(getErrorText(requestError, 'adminApproveFailed'));
      }
    }
    setApproveBusy(false);
  };

  const handleRejected = () => {
    notify('success', 'adminRejectDone', rejecting.sbd);
    setRejecting(null);
    setDetail(null);
    refresh();
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await apis.admin.exportRegistrations(filters);
      saveBlobResponse(response, t('adminRegistrationsExportFile'));
    } catch (requestError) {
      notifyError(requestError, 'adminExportFailed');
    }
    setExporting(false);
  };

  const tabLabel = (value) => {
    let count = null;
    if (counts) {
      count =
        value === 'all'
          ? (counts.pending || 0) +
            (counts.approved || 0) +
            (counts.rejected || 0)
          : counts[value] || 0;
    }
    return (
      <span className="registrations-tab">
        {t(`adminStatusTab_${value}`)}
        {count !== null && (
          <span className="registrations-tab-count">{count}</span>
        )}
      </span>
    );
  };

  const columns = [
    {
      key: 'sbd',
      label: t('adminFieldSbd'),
      render: (row) => <span className="cell-strong">{row.sbd}</span>,
    },
    {
      key: 'fullName',
      label: t('adminFieldFullName'),
      minWidth: 200,
      render: (row) => (
        <span className="cell-name">
          {row.fullName}
          {(row.changedFields || []).length > 0 && (
            <AdminStatusChip tone="warning" title={t('adminChangedFieldsHint')}>
              {t('adminChangedFields', { total: row.changedFields.length })}
            </AdminStatusChip>
          )}
        </span>
      ),
    },
    {
      key: 'submittedAt',
      label: t('adminColSubmittedAt'),
      render: (row) => formatDateTime(getSubmittedAt(row)) || '—',
    },
    {
      key: 'status',
      label: t('adminColStatus'),
      render: (row) => (
        <AdminStatusChip tone={STATUS_TONE[row.status]}>
          {t(`adminStatus_${row.status}`)}
        </AdminStatusChip>
      ),
    },
    {
      key: 'sbd2',
      label: t('adminFieldSbd2'),
      render: (row) =>
        row.sbd2 ? (
          <span className="cell-strong">{row.sbd2}</span>
        ) : (
          <span className="cell-muted">{t('adminSbd2NotIssued')}</span>
        ),
    },
    {
      key: 'actions',
      label: t('adminColActions'),
      align: 'right',
      sticky: true,
      render: (row) => (
        <span className="cell-actions">
          <AdminButton
            variant="text"
            customStyle={{ padding: '4px 10px' }}
            onClick={(event) => {
              event.stopPropagation();
              setDetail(row);
            }}
          >
            {t('adminView')}
          </AdminButton>
          {row.status === STATUS.PENDING && (
            <>
              <AdminButton
                variant="outlined"
                customStyle={{ padding: '4px 12px' }}
                onClick={(event) => {
                  event.stopPropagation();
                  openApprove([row]);
                }}
              >
                {t('adminApprove')}
              </AdminButton>
              <AdminButton
                variant="text"
                danger
                customStyle={{ padding: '4px 10px' }}
                onClick={(event) => {
                  event.stopPropagation();
                  setRejecting(row);
                }}
              >
                {t('adminReject')}
              </AdminButton>
            </>
          )}
        </span>
      ),
    },
  ];

  const canSelect = tab === STATUS.PENDING || tab === 'all';
  const settingsLink = (
    <Link to={ROUTE.ADMIN_SETTINGS} className="registrations-link">
      {t('adminGoToSettings')}
    </Link>
  );

  return (
    <StyledAdminRegistrations>
      <AdminPageHeader
        title={t('adminRegistrationsTitle')}
        description={t('adminRegistrationsDescription')}
        actions={
          <AdminButton
            variant="outlined"
            startIcon={<ExportIcon />}
            loading={exporting}
            disabled={total === 0}
            onClick={handleExport}
          >
            {t('adminExportExcel')}
          </AdminButton>
        }
      />

      {prefix === '' && (
        <Alert severity="warning" className="registrations-alert">
          {t('adminPrefixMissingBanner')} {settingsLink}
        </Alert>
      )}

      <AdminCard flush>
        <Tabs
          value={tab}
          onChange={(event, value) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          indicatorColor="secondary"
          className="registrations-tabs"
          aria-label={t('adminColStatus')}
        >
          {TABS.map((value) => (
            <Tab key={value} value={value} label={tabLabel(value)} />
          ))}
        </Tabs>
        <div className="registrations-toolbar">
          <TextField
            size="small"
            className="registrations-search"
            label={t('adminSearch')}
            placeholder={t('adminRegistrationsSearchPlaceholder')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          {canSelect && (
            <div className="registrations-bulk" role="status">
              <span className="registrations-bulk-text">
                {selectedRows.length > 0
                  ? t('adminSelectedCount', { total: selectedRows.length })
                  : t('adminSelectHint')}
              </span>
              <AdminButton
                startIcon={<ApproveIcon />}
                disabled={selectedRows.length === 0}
                onClick={() => openApprove(selectedRows)}
              >
                {selectedRows.length > 0
                  ? t('adminApproveMany', { total: selectedRows.length })
                  : t('adminApproveSelected')}
              </AdminButton>
            </div>
          )}
        </div>
        <AdminDataTable
          caption={t('adminRegistrationsTitle')}
          columns={columns}
          rows={items}
          loading={loading}
          error={error ? getErrorText(error, 'adminLoadFailed') : ''}
          onRetry={reload}
          emptyTitle={
            debouncedSearch
              ? t('adminNoMatch')
              : t(`adminRegistrationsEmpty_${tab}`)
          }
          emptyDescription={
            debouncedSearch
              ? t('adminNoMatchDescription')
              : t('adminRegistrationsEmptyDescription')
          }
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(value) => {
            setLimit(value);
            setPage(1);
          }}
          selectable={canSelect}
          selectedIds={selectedIds}
          onSelectedChange={setSelectedIds}
          isRowSelectable={(row) => row.status === STATUS.PENDING}
          onRowClick={setDetail}
          minWidth={900}
        />
      </AdminCard>

      <RegistrationDetailDrawer
        registration={detail}
        onClose={() => setDetail(null)}
        onApprove={(row) => openApprove([row])}
        onReject={setRejecting}
      />

      <AdminConfirmDialog
        open={!!approving}
        maxWidth="sm"
        title={t('adminApproveConfirmTitle', {
          total: approving ? approving.length : 0,
        })}
        confirmLabel={t('adminApproveConfirmButton', {
          total: approving ? approving.length : 0,
        })}
        loading={approveBusy}
        confirmDisabled={prefixRequired || prefix === ''}
        error={approveError}
        onConfirm={handleApprove}
        onClose={() => setApproving(null)}
      >
        {approving && (
          <>
            <p>
              {approving.length === 1
                ? t('adminApproveConfirmOne', {
                    sbd: approving[0].sbd,
                    name: approving[0].fullName,
                  })
                : t('adminApproveConfirmMany', { total: approving.length })}
            </p>
            <p>
              <strong>{t('adminApproveConfirmWarning')}</strong>
            </p>
            {prefix && (
              <p className="dialog-muted">
                {t('adminApproveConfirmPrefix', { prefix })}
              </p>
            )}
            {(prefixRequired || prefix === '') && (
              <Alert severity="warning" className="dialog-alert">
                {t('adminPrefixRequired')} {settingsLink}
              </Alert>
            )}
          </>
        )}
      </AdminConfirmDialog>

      <ApproveResultDialog
        result={approveResult}
        onClose={() => setApproveResult(null)}
      />

      <RejectDialog
        registration={rejecting}
        onClose={() => setRejecting(null)}
        onRejected={handleRejected}
      />
    </StyledAdminRegistrations>
  );
};

export default AdminRegistrations;
