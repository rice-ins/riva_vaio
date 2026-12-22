import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { InputAdornment, Tab, Tabs, TextField } from '@mui/material';
import { SearchRounded as SearchIcon } from '@mui/icons-material';
import apis from '@src/apis';
import { PAGINATION_LIMIT } from '@src/constants';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import AdminDataTable from '@src/new-components/AdminDataTable';
import AdminPageHeader from '@src/new-components/AdminPageHeader';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import CertificateRegenerateDialog from '@src/containers/AdminCertificates/CertificateRegenerateDialog';
import useAdminList from '@src/hooks/useAdminList';
import useAdminNotify from '@src/hooks/useAdminNotify';
import useDebounce from '@src/hooks/useDebounce';
import { formatDateTime } from '@src/utils/adminDate';
import EditRequestDrawer from './EditRequestDrawer';
import RejectDialog from './RejectDialog';
import { COMPARE_FIELDS, STATUS, STATUS_TONE } from './helpers';
import { StyledAdminEditRequests } from './index.style';

const TABS = [STATUS.PENDING, STATUS.APPROVED, STATUS.REJECTED, 'all'];

// Các thông tin in trên giấy chứng nhận: sửa thì giấy đã tạo phải tạo lại.
const CERTIFICATE_FIELDS = ['fullName', 'grade', 'school'];

const AdminEditRequests = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { getErrorText, notify } = useAdminNotify();

  const [tab, setTab] = useState(() => {
    const status = new URLSearchParams(location.search).get('status');
    return TABS.includes(status) ? status : STATUS.PENDING;
  });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(PAGINATION_LIMIT);

  const [counts, setCounts] = useState(null);
  const [detail, setDetail] = useState(null);
  const [approving, setApproving] = useState(null);
  const [approveBusy, setApproveBusy] = useState(false);
  const [approveError, setApproveError] = useState('');
  const [rejecting, setRejecting] = useState(null);
  // Thí sinh vừa được sửa thông tin in trên giấy mà đã có giấy: nhắc tạo lại.
  const [regenerating, setRegenerating] = useState(null);

  const debouncedSearch = useDebounce(search.trim());

  const { items, total, loading, error, reload } = useAdminList(
    apis.admin.getEditRequests,
    {
      status: tab === 'all' ? '' : tab,
      search: debouncedSearch,
      page,
      limit,
    },
  );

  // Số trên các tab: không chặn danh sách nếu tải lỗi.
  const loadCounts = useCallback(async () => {
    try {
      const { result } = await apis.admin.getStats();
      setCounts(result.editRequests || {});
    } catch (requestError) {
      // Bỏ qua: tab vẫn dùng được, chỉ thiếu số đếm.
    }
  }, []);

  useEffect(() => {
    loadCounts();
  }, [loadCounts]);

  useEffect(() => {
    setPage(1);
  }, [tab, debouncedSearch]);

  useEffect(() => {
    if (!loading && !error && items.length === 0 && total > 0 && page > 1)
      setPage(Math.max(1, Math.ceil(total / limit)));
  }, [loading, error, items, total, page, limit]);

  const refresh = () => {
    setDetail(null);
    reload();
    loadCounts();
  };

  const openApprove = (row) => {
    setApproveError('');
    setApproving(row);
  };

  const handleApprove = async () => {
    setApproveBusy(true);
    setApproveError('');
    try {
      const { result } = await apis.admin.approveEditRequest(approving.id);
      const { candidate } = result;
      const printedChanged = CERTIFICATE_FIELDS.some((name) =>
        (approving.changedFields || []).includes(name),
      );
      notify('success', 'adminApproveDone', approving.sbd);
      setApproving(null);
      refresh();
      if (candidate && candidate.certificate && printedChanged)
        setRegenerating(candidate);
    } catch (requestError) {
      setApproveError(getErrorText(requestError, 'adminApproveFailed'));
    }
    setApproveBusy(false);
  };

  const handleRejected = () => {
    notify('success', 'adminRejectDone', rejecting.sbd);
    setRejecting(null);
    refresh();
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
      <span className="requests-tab">
        {t(`adminStatusTab_${value}`)}
        {count !== null && <span className="requests-tab-count">{count}</span>}
      </span>
    );
  };

  const changedLabels = (row) =>
    COMPARE_FIELDS.filter(({ name }) =>
      (row.changedFields || []).includes(name),
    )
      .map(({ label }) => t(label))
      .join(', ');

  const columns = [
    {
      key: 'sbd',
      label: t('adminFieldSbd'),
      render: (row) => <span className="cell-strong">{row.sbd}</span>,
    },
    { key: 'fullName', label: t('adminFieldFullName'), minWidth: 180 },
    {
      key: 'changedFields',
      label: t('adminColChangedFields'),
      minWidth: 180,
      nowrap: false,
      render: changedLabels,
    },
    {
      key: 'createdAt',
      label: t('adminColSubmittedAt'),
      render: (row) => formatDateTime(row.createdAt) || '—',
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
                  openApprove(row);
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

  return (
    <StyledAdminEditRequests>
      <AdminPageHeader
        title={t('adminEditRequests')}
        description={t('adminEditRequestsDescription')}
      />

      <AdminCard flush>
        <Tabs
          value={tab}
          onChange={(event, value) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          indicatorColor="secondary"
          className="requests-tabs"
          aria-label={t('adminColStatus')}
        >
          {TABS.map((value) => (
            <Tab key={value} value={value} label={tabLabel(value)} />
          ))}
        </Tabs>
        <div className="requests-toolbar">
          <TextField
            size="small"
            className="requests-search"
            label={t('adminSearch')}
            placeholder={t('adminEditRequestsSearchPlaceholder')}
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
        </div>
        <AdminDataTable
          caption={t('adminEditRequests')}
          columns={columns}
          rows={items}
          loading={loading}
          error={error ? getErrorText(error, 'adminLoadFailed') : ''}
          onRetry={reload}
          emptyTitle={
            debouncedSearch
              ? t('adminNoMatch')
              : t(`adminEditRequestsEmpty_${tab}`)
          }
          emptyDescription={
            debouncedSearch
              ? t('adminNoMatchDescription')
              : t('adminEditRequestsEmptyDescription')
          }
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(value) => {
            setLimit(value);
            setPage(1);
          }}
          onRowClick={setDetail}
          minWidth={900}
        />
      </AdminCard>

      <EditRequestDrawer
        request={detail}
        onClose={() => setDetail(null)}
        onApprove={openApprove}
        onReject={setRejecting}
      />

      <AdminConfirmDialog
        open={!!approving}
        maxWidth="sm"
        title={t('adminApproveTitle')}
        confirmLabel={t('adminApproveEdit')}
        loading={approveBusy}
        error={approveError}
        onConfirm={handleApprove}
        onClose={() => setApproving(null)}
      >
        {approving && (
          <>
            <p>
              {t('adminApproveText', {
                sbd: approving.sbd,
                name: approving.fullName,
              })}
            </p>
            <p>
              <strong>{changedLabels(approving)}</strong>
            </p>
          </>
        )}
      </AdminConfirmDialog>

      <RejectDialog
        request={rejecting}
        onClose={() => setRejecting(null)}
        onRejected={handleRejected}
      />

      <CertificateRegenerateDialog
        candidate={regenerating}
        edited
        onClose={() => setRegenerating(null)}
        onSaved={() => setRegenerating(null)}
      />
    </StyledAdminEditRequests>
  );
};

export default AdminEditRequests;
