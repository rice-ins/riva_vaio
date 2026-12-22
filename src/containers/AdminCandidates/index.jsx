import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Autocomplete,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Tooltip,
} from '@mui/material';
import {
  DeleteOutlineRounded as DeleteIcon,
  EditOutlined as EditIcon,
  FileDownloadOutlined as ExportIcon,
  SearchRounded as SearchIcon,
  UploadFileRounded as UploadIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import { PAGINATION_LIMIT } from '@src/constants';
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
import { formatDate } from '@src/utils/adminDate';
import { saveBlobResponse } from '@src/utils/adminFile';
import CertificateRegenerateDialog from '@src/containers/AdminCertificates/CertificateRegenerateDialog';
import CandidateEditDialog from './CandidateEditDialog';
import Round1ImportDialog from './Round1ImportDialog';
import Round2ImportDialog from './Round2ImportDialog';
import { StyledAdminCandidates } from './index.style';

const BOOLEAN_FILTERS = ['', 'true', 'false'];
const REGISTRATION_TONE = {
  pending: 'warning',
  approved: 'success',
  rejected: 'error',
};

const readBooleanQuery = (query, name) => {
  const value = query.get(name);
  return value === 'true' || value === 'false' ? value : '';
};

const dash = (value) => value || '—';

// Các thông tin in trên giấy chứng nhận (và SBD là tên file).
const CERTIFICATE_FIELDS = ['sbd', 'fullName', 'grade', 'school'];

const AdminCandidates = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { getErrorText, notifyError, notify } = useAdminNotify();

  // Bộ lọc ban đầu đọc từ URL để bảng điều khiển dẫn thẳng vào danh sách đã lọc.
  const [initialQuery] = useState(() => new URLSearchParams(location.search));
  const [search, setSearch] = useState(initialQuery.get('search') || '');
  // Server lọc khu vực theo đúng tên (không phải "chứa"), nên chỉ áp dụng khi
  // chọn gợi ý, bấm Enter hoặc rời ô; đang gõ dở thì chưa lọc.
  const [region, setRegion] = useState(initialQuery.get('region') || '');
  const [regionInput, setRegionInput] = useState(region);
  const [round2Qualified, setRound2Qualified] = useState(
    readBooleanQuery(initialQuery, 'round2Qualified'),
  );
  const [hasCertificate, setHasCertificate] = useState(
    readBooleanQuery(initialQuery, 'hasCertificate'),
  );
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(PAGINATION_LIMIT);
  const [regionOptions, setRegionOptions] = useState([]);

  const [importing, setImporting] = useState(''); // '' | 'round1' | 'round2'
  const [editing, setEditing] = useState(null);
  // Thí sinh vừa sửa thông tin in trên giấy mà đã có giấy: nhắc tạo lại.
  const [regenerating, setRegenerating] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [exporting, setExporting] = useState(false);

  const debouncedSearch = useDebounce(search.trim());
  const filters = {
    search: debouncedSearch,
    region: region.trim(),
    round2Qualified,
    hasCertificate,
  };

  const { items, total, loading, error, reload } = useAdminList(
    apis.admin.getCandidates,
    { ...filters, page, limit },
  );

  // Đổi bộ lọc thì quay về trang 1.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, region, round2Qualified, hasCertificate]);

  // Xóa hết dòng của trang cuối thì lùi về trang còn dữ liệu.
  useEffect(() => {
    if (!loading && !error && items.length === 0 && total > 0 && page > 1)
      setPage(Math.max(1, Math.ceil(total / limit)));
  }, [loading, error, items, total, page, limit]);

  // API chưa có danh sách khu vực: gợi ý từ các khu vực đã thấy trong bảng.
  useEffect(() => {
    const seen = items.map((item) => item.region).filter(Boolean);
    if (seen.some((item) => !regionOptions.includes(item)))
      setRegionOptions(
        Array.from(new Set([...regionOptions, ...seen])).sort((a, b) =>
          a.localeCompare(b, 'vi'),
        ),
      );
  }, [items]);

  const hasFilters = !!(search || region || round2Qualified || hasCertificate);

  const handleClearFilters = () => {
    setSearch('');
    setRegion('');
    setRegionInput('');
    setRound2Qualified('');
    setHasCertificate('');
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await apis.admin.exportCandidates(filters);
      saveBlobResponse(response, t('adminCandidatesExportFile'));
    } catch (requestError) {
      notifyError(requestError, 'adminExportFailed');
    }
    setExporting(false);
  };

  const handleOpenDelete = (row) => {
    setDeleteError('');
    setDeleting(row);
  };

  const handleDelete = async () => {
    setDeleteBusy(true);
    setDeleteError('');
    try {
      await apis.admin.deleteCandidate(deleting.id);
      notify('success', 'adminCandidateDeleted', deleting.sbd);
      setDeleting(null);
      reload();
    } catch (requestError) {
      const { errorCode } = getApiError(requestError);
      setDeleteError(
        errorCode === 'CANDIDATE_HAS_REGISTRATION'
          ? t('adminCandidateHasRegistration')
          : getErrorText(requestError, 'adminDeleteFailed'),
      );
    }
    setDeleteBusy(false);
  };

  const handleSaved = (result) => {
    const updated = { ...editing, ...(result || {}) };
    const printedChanged = CERTIFICATE_FIELDS.some(
      (name) => (editing[name] || '') !== (updated[name] || ''),
    );
    setEditing(null);
    notify('success', 'adminCandidateSaved');
    reload();
    if (editing.certificate && printedChanged) setRegenerating(updated);
  };

  const columns = [
    {
      key: 'sbd',
      label: t('adminFieldSbd'),
      render: (row) => <span className="cell-strong">{row.sbd}</span>,
    },
    { key: 'fullName', label: t('adminFieldFullName'), minWidth: 160 },
    {
      key: 'dob',
      label: t('adminFieldDob'),
      render: (row) => dash(formatDate(row.dob)),
    },
    { key: 'grade', label: t('adminFieldGrade'), render: (r) => dash(r.grade) },
    {
      key: 'school',
      label: t('adminFieldSchool'),
      minWidth: 200,
      maxWidth: 280,
      nowrap: false,
      render: (row) => dash(row.school),
    },
    {
      key: 'province',
      label: t('adminFieldProvince'),
      render: (row) => dash(row.province),
    },
    {
      key: 'region',
      label: t('adminFieldRegion'),
      render: (row) => dash(row.region),
    },
    {
      key: 'parentName',
      label: t('adminFieldParentName'),
      render: (row) => dash(row.parentName),
    },
    { key: 'phone', label: t('adminFieldPhone'), render: (r) => dash(r.phone) },
    { key: 'email', label: t('adminFieldEmail'), render: (r) => dash(r.email) },
    {
      key: 'round2Qualified',
      label: t('adminColRound2'),
      render: (row) =>
        row.round2Qualified ? (
          <AdminStatusChip tone="success">
            {t('adminQualified')}
          </AdminStatusChip>
        ) : (
          <AdminStatusChip>{t('adminNotQualified')}</AdminStatusChip>
        ),
    },
    {
      key: 'certificate',
      label: t('adminColCertificate'),
      render: (row) =>
        row.certificate ? (
          <AdminStatusChip tone="info">{t('adminHasFile')}</AdminStatusChip>
        ) : (
          <span className="cell-muted">{t('adminNoFile')}</span>
        ),
    },
    {
      key: 'registration',
      label: t('adminColRegistration'),
      render: (row) =>
        row.registration ? (
          <span className="cell-registration">
            <AdminStatusChip tone={REGISTRATION_TONE[row.registration.status]}>
              {t(`adminStatus_${row.registration.status}`)}
            </AdminStatusChip>
            {row.registration.sbd2 && (
              <span className="cell-strong">{row.registration.sbd2}</span>
            )}
          </span>
        ) : (
          <span className="cell-muted">{t('adminNotRegistered')}</span>
        ),
    },
    {
      key: 'actions',
      label: t('adminColActions'),
      align: 'right',
      sticky: true,
      render: (row) => (
        <>
          <Tooltip title={t('adminEdit')}>
            <IconButton
              size="small"
              aria-label={t('adminEditCandidate', { sbd: row.sbd })}
              onClick={() => setEditing(row)}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={t('adminDelete')}>
            <IconButton
              size="small"
              aria-label={t('adminDeleteCandidate', { sbd: row.sbd })}
              onClick={() => handleOpenDelete(row)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  const booleanSelect = (label, value, onChange, prefix) => (
    <TextField
      select
      size="small"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="filter-select"
      SelectProps={{ displayEmpty: true }}
      InputLabelProps={{ shrink: true }}
    >
      {BOOLEAN_FILTERS.map((option) => (
        <MenuItem key={option || 'all'} value={option}>
          {t(`${prefix}_${option || 'all'}`)}
        </MenuItem>
      ))}
    </TextField>
  );

  const blockedByRegistration = !!(deleting && deleting.registration);

  return (
    <StyledAdminCandidates>
      <AdminPageHeader
        title={t('adminCandidatesTitle')}
        description={t('adminCandidatesDescription')}
        actions={
          <>
            <AdminButton
              variant="outlined"
              startIcon={<ExportIcon />}
              loading={exporting}
              disabled={total === 0}
              onClick={handleExport}
            >
              {t('adminExportExcel')}
            </AdminButton>
            <AdminButton
              variant="outlined"
              startIcon={<UploadIcon />}
              onClick={() => setImporting('round2')}
            >
              {t('adminImportRound2Button')}
            </AdminButton>
            <AdminButton
              startIcon={<UploadIcon />}
              onClick={() => setImporting('round1')}
            >
              {t('adminImportRound1Button')}
            </AdminButton>
          </>
        }
      />

      <AdminCard flush>
        <div className="candidates-filters">
          <TextField
            size="small"
            className="filter-search"
            label={t('adminSearch')}
            placeholder={t('adminCandidatesSearchPlaceholder')}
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
          <Autocomplete
            freeSolo
            autoSelect
            size="small"
            className="filter-region"
            options={regionOptions}
            value={region || null}
            onChange={(event, value) => setRegion((value || '').trim())}
            inputValue={regionInput}
            onInputChange={(event, value) => {
              setRegionInput(value || '');
              // Xóa hết chữ trong ô = bỏ lọc khu vực.
              if (!value) setRegion('');
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label={t('adminFieldRegion')}
                placeholder={t('adminFilterRegionPlaceholder')}
                InputLabelProps={{ ...params.InputLabelProps, shrink: true }}
              />
            )}
          />
          {booleanSelect(
            t('adminColRound2'),
            round2Qualified,
            setRound2Qualified,
            'adminFilterRound2',
          )}
          {booleanSelect(
            t('adminColCertificate'),
            hasCertificate,
            setHasCertificate,
            'adminFilterCertificate',
          )}
          {hasFilters && (
            <AdminButton variant="text" onClick={handleClearFilters}>
              {t('adminClearFilters')}
            </AdminButton>
          )}
          <span className="candidates-total" role="status">
            {!loading && !error && t('adminCandidatesTotal', { total })}
          </span>
        </div>
        <AdminDataTable
          caption={t('adminCandidatesTitle')}
          columns={columns}
          rows={items}
          loading={loading}
          error={error ? getErrorText(error, 'adminLoadFailed') : ''}
          onRetry={reload}
          emptyTitle={
            hasFilters ? t('adminNoMatch') : t('adminCandidatesEmptyTitle')
          }
          emptyDescription={
            hasFilters
              ? t('adminNoMatchDescription')
              : t('adminCandidatesEmptyDescription')
          }
          emptyAction={
            hasFilters ? (
              <AdminButton variant="outlined" onClick={handleClearFilters}>
                {t('adminClearFilters')}
              </AdminButton>
            ) : (
              <AdminButton
                startIcon={<UploadIcon />}
                onClick={() => setImporting('round1')}
              >
                {t('adminImportRound1Button')}
              </AdminButton>
            )
          }
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(value) => {
            setLimit(value);
            setPage(1);
          }}
          minWidth={1500}
        />
      </AdminCard>

      <Round1ImportDialog
        open={importing === 'round1'}
        onClose={() => setImporting('')}
        onImported={reload}
      />
      <Round2ImportDialog
        open={importing === 'round2'}
        onClose={() => setImporting('')}
        onImported={reload}
      />
      <CandidateEditDialog
        candidate={editing}
        onClose={() => setEditing(null)}
        onSaved={handleSaved}
      />
      <CertificateRegenerateDialog
        candidate={regenerating}
        edited
        onClose={() => setRegenerating(null)}
        onSaved={() => {
          setRegenerating(null);
          reload();
        }}
      />
      <AdminConfirmDialog
        open={!!deleting}
        danger
        title={t('adminDeleteCandidateTitle')}
        confirmLabel={t('adminDeleteCandidateConfirm')}
        loading={deleteBusy}
        confirmDisabled={blockedByRegistration}
        error={
          deleteError ||
          (blockedByRegistration ? t('adminCandidateHasRegistration') : '')
        }
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      >
        {deleting && (
          <>
            <p>
              {t('adminDeleteCandidateText', {
                sbd: deleting.sbd,
                name: deleting.fullName,
              })}
            </p>
            <p className="dialog-muted">{t('adminDeleteCandidateNote')}</p>
          </>
        )}
      </AdminConfirmDialog>
    </StyledAdminCandidates>
  );
};

export default AdminCandidates;
