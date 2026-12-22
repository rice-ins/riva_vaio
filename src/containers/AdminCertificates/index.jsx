import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from '@mui/material';
import {
  AutorenewRounded as RegenerateIcon,
  DeleteOutlineRounded as DeleteIcon,
  FileDownloadOutlined as DownloadIcon,
  SearchRounded as SearchIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import { PAGINATION_LIMIT } from '@src/constants';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import AdminDataTable from '@src/new-components/AdminDataTable';
import AdminPageHeader from '@src/new-components/AdminPageHeader';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import useAdminList from '@src/hooks/useAdminList';
import useAdminNotify from '@src/hooks/useAdminNotify';
import useDebounce from '@src/hooks/useDebounce';
import { formatDateTime } from '@src/utils/adminDate';
import { formatFileSize, saveBlobResponse } from '@src/utils/adminFile';
import CertificateGenerate from './CertificateGenerate';
import CertificateRegenerateDialog from './CertificateRegenerateDialog';
import { StyledAdminCertificates } from './index.style';

// Các danh sách xem được; value cũng là đuôi key i18n adminFilterCertificate_*.
const VIEW = { HAS: 'true', MISSING: 'false', STALE: 'stale' };

const VIEW_PARAMS = {
  [VIEW.HAS]: { hasCertificate: 'true' },
  [VIEW.MISSING]: { hasCertificate: 'false' },
  [VIEW.STALE]: { certificateStale: 'true' },
};

// Bảng điều khiển mở thẳng danh sách: ?hasCertificate=false (chưa có file),
// ?certificateStale=true (cần tạo lại).
const readView = (search) => {
  const query = new URLSearchParams(search);
  if (query.get('certificateStale') === 'true') return VIEW.STALE;
  return query.get('hasCertificate') === 'false' ? VIEW.MISSING : VIEW.HAS;
};

const dash = (value) => value || '—';

const AdminCertificates = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { getErrorText, notifyError, notify } = useAdminNotify();
  const mountedRef = useRef(true);

  const [initialView] = useState(() => readView(location.search));
  const [view, setView] = useState(initialView);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(PAGINATION_LIMIT);
  const [downloadingId, setDownloadingId] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [regenerating, setRegenerating] = useState(null);
  // Tăng mỗi khi danh sách chứng chỉ đổi để khối Tạo chứng chỉ đếm lại.
  const [changeKey, setChangeKey] = useState(0);

  const debouncedSearch = useDebounce(search.trim());
  const { items, total, loading, error, reload } = useAdminList(
    apis.admin.getCandidates,
    { ...VIEW_PARAMS[view], search: debouncedSearch, page, limit },
  );

  useEffect(
    () => () => {
      mountedRef.current = false;
    },
    [],
  );

  const handleChanged = () => {
    reload();
    setChangeKey((key) => key + 1);
  };

  useEffect(() => {
    setPage(1);
  }, [view, debouncedSearch]);

  useEffect(() => {
    if (!loading && !error && items.length === 0 && total > 0 && page > 1)
      setPage(Math.max(1, Math.ceil(total / limit)));
  }, [loading, error, items, total, page, limit]);

  const handleDownload = async (row) => {
    setDownloadingId(row.id);
    try {
      const response = await apis.admin.downloadCertificate(row.id);
      saveBlobResponse(response, `${row.sbd}.pdf`);
    } catch (requestError) {
      notifyError(requestError, 'adminDownloadFailed');
    }
    if (mountedRef.current) setDownloadingId(null);
  };

  const handleOpenDelete = (row) => {
    setDeleteError('');
    setDeleting(row);
  };

  const handleDelete = async () => {
    setDeleteBusy(true);
    setDeleteError('');
    try {
      await apis.admin.deleteCertificate(deleting.id);
      notify('success', 'adminCertificateDeleted', deleting.sbd);
      setDeleting(null);
      handleChanged();
    } catch (requestError) {
      setDeleteError(getErrorText(requestError, 'adminDeleteFailed'));
    }
    setDeleteBusy(false);
  };

  const withFile = view !== VIEW.MISSING;

  const baseColumns = [
    {
      key: 'sbd',
      label: t('adminFieldSbd'),
      render: (row) => <span className="cell-strong">{row.sbd}</span>,
    },
    { key: 'fullName', label: t('adminFieldFullName'), minWidth: 160 },
  ];

  const columns = withFile
    ? [
        ...baseColumns,
        {
          key: 'fileName',
          label: t('adminColFileName'),
          render: (row) => dash(row.certificate && row.certificate.fileName),
        },
        {
          key: 'size',
          label: t('adminColFileSize'),
          align: 'right',
          render: (row) =>
            dash(row.certificate && formatFileSize(row.certificate.size)),
        },
        {
          key: 'uploadedAt',
          label: t('adminColUploadedAt'),
          render: (row) =>
            row.certificateStale ? (
              <span className="cell-stale">
                {formatDateTime(row.certificate.uploadedAt)}
                <AdminStatusChip tone="warning">
                  {t('adminCertificateStale')}
                </AdminStatusChip>
              </span>
            ) : (
              dash(
                row.certificate && formatDateTime(row.certificate.uploadedAt),
              )
            ),
        },
        {
          key: 'actions',
          label: t('adminColActions'),
          align: 'right',
          sticky: true,
          render: (row) => (
            <>
              <Tooltip title={t('adminCertRegen')}>
                <IconButton
                  size="small"
                  aria-label={t('adminCertRegenAria', { sbd: row.sbd })}
                  onClick={() => setRegenerating(row)}
                >
                  <RegenerateIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title={t('adminDownload')}>
                <span>
                  <IconButton
                    size="small"
                    disabled={downloadingId === row.id}
                    aria-label={t('adminDownloadCertificate', { sbd: row.sbd })}
                    onClick={() => handleDownload(row)}
                  >
                    {downloadingId === row.id ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <DownloadIcon fontSize="small" />
                    )}
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title={t('adminDelete')}>
                <IconButton
                  size="small"
                  aria-label={t('adminDeleteCertificate', { sbd: row.sbd })}
                  onClick={() => handleOpenDelete(row)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ),
        },
      ]
    : [
        ...baseColumns,
        {
          key: 'grade',
          label: t('adminFieldGrade'),
          render: (row) => dash(row.grade),
        },
        {
          key: 'school',
          label: t('adminFieldSchool'),
          nowrap: false,
          minWidth: 200,
          render: (row) => dash(row.school),
        },
        {
          key: 'expectedFile',
          label: t('adminColExpectedFile'),
          render: (row) => <code className="cell-code">{row.sbd}.pdf</code>,
        },
      ];

  const emptyTitle = debouncedSearch
    ? t('adminNoMatch')
    : t(`adminCertificatesEmpty_${view}`);

  return (
    <StyledAdminCertificates>
      <AdminPageHeader
        title={t('adminCertificatesTitle')}
        description={t('adminCertificatesDescription')}
      />

      <CertificateGenerate
        initialScope={initialView === VIEW.STALE ? VIEW.STALE : undefined}
        refreshKey={changeKey}
        onGenerated={handleChanged}
      />

      <AdminCard
        title={t('adminCertificatesListTitle')}
        description={t('adminCertificatesListDescription')}
        flush
        className="certificates-list"
      >
        <div className="certificates-toolbar">
          <ToggleButtonGroup
            exclusive
            size="small"
            value={view}
            onChange={(event, value) => value && setView(value)}
            aria-label={t('adminColCertificate')}
          >
            {Object.values(VIEW).map((value) => (
              <ToggleButton key={value} value={value}>
                {t(`adminFilterCertificate_${value}`)}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <TextField
            size="small"
            className="certificates-search"
            label={t('adminSearch')}
            placeholder={t('adminCertificatesSearchPlaceholder')}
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
          <span className="certificates-total" role="status">
            {!loading && !error && t('adminCandidatesTotal', { total })}
          </span>
        </div>
        <AdminDataTable
          caption={t('adminCertificatesListTitle')}
          columns={columns}
          rows={items}
          loading={loading}
          error={error ? getErrorText(error, 'adminLoadFailed') : ''}
          onRetry={reload}
          emptyTitle={emptyTitle}
          emptyDescription={
            debouncedSearch ? t('adminNoMatchDescription') : undefined
          }
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(value) => {
            setLimit(value);
            setPage(1);
          }}
          minWidth={760}
        />
      </AdminCard>

      <CertificateRegenerateDialog
        candidate={regenerating}
        onClose={() => setRegenerating(null)}
        onSaved={() => {
          setRegenerating(null);
          handleChanged();
        }}
      />

      <AdminConfirmDialog
        open={!!deleting}
        danger
        title={t('adminDeleteCertificateTitle')}
        confirmLabel={t('adminDeleteCertificateConfirm')}
        loading={deleteBusy}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      >
        {deleting && (
          <>
            <p>
              {t('adminDeleteCertificateText', {
                sbd: deleting.sbd,
                name: deleting.fullName,
              })}
            </p>
            <p className="dialog-muted">{t('adminDeleteCertificateNote')}</p>
          </>
        )}
      </AdminConfirmDialog>
    </StyledAdminCertificates>
  );
};

export default AdminCertificates;
