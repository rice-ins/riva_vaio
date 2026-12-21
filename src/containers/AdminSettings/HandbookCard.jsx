import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, LinearProgress } from '@mui/material';
import {
  DeleteOutlineRounded as DeleteIcon,
  OpenInNewRounded as OpenIcon,
  PictureAsPdfOutlined as PdfIcon,
  UploadFileRounded as UploadIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import ROUTE from '@src/constants/route';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import useAdminNotify from '@src/hooks/useAdminNotify';
import { formatDateTime } from '@src/utils/adminDate';
import { MB, formatFileSize } from '@src/utils/adminFile';

const MAX_HANDBOOK_SIZE = 50 * MB;

// Sổ tay PDF: tải lên / thay thế / xóa. Các thao tác này có hiệu lực ngay,
// không phụ thuộc nút "Lưu cấu hình".
const HandbookCard = ({ handbook, onChange }) => {
  const { t } = useTranslation();
  const { getErrorText, notify } = useAdminNotify();
  const inputRef = useRef(null);
  const [pendingFile, setPendingFile] = useState(null); // chờ xác nhận thay thế
  const [uploading, setUploading] = useState(false);
  const [percent, setPercent] = useState(0);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const upload = async (file) => {
    setPendingFile(null);
    setUploading(true);
    setPercent(0);
    setError('');
    try {
      const { result } = await apis.admin.uploadHandbook(file, (event) => {
        if (event.total)
          setPercent(Math.round((event.loaded / event.total) * 100));
      });
      onChange(result);
      notify('success', 'adminHandbookUploaded');
    } catch (requestError) {
      setError(getErrorText(requestError, 'adminUploadFailed'));
    }
    setUploading(false);
  };

  const handlePick = (event) => {
    const [file] = event.target.files;
    // eslint-disable-next-line no-param-reassign
    event.target.value = '';
    if (!file) return;

    setError('');
    // MIME có thể trống hoặc là biến thể tùy hệ điều hành; server kiểm tra
    // lại bằng nội dung file.
    const isPdf =
      /\.pdf$/i.test(file.name) && (!file.type || /pdf/i.test(file.type));
    if (!isPdf) {
      setError(t('adminHandbookOnlyPdf'));
      return;
    }
    if (file.size > MAX_HANDBOOK_SIZE) {
      setError(t('adminHandbookTooLarge', { size: formatFileSize(file.size) }));
      return;
    }

    if (handbook) setPendingFile(file);
    else upload(file);
  };

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      const { result } = await apis.admin.deleteHandbook();
      onChange(result || { handbook: null });
      notify('success', 'adminHandbookDeleted');
      setConfirmDelete(false);
    } catch (requestError) {
      setDeleteError(getErrorText(requestError, 'adminDeleteFailed'));
    }
    setDeleting(false);
  };

  return (
    <AdminCard
      title={t('adminHandbookTitle')}
      description={t('adminHandbookDescription')}
      actions={
        <AdminButton
          variant="text"
          component="a"
          href={ROUTE.HANDBOOK}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<OpenIcon />}
        >
          {t('adminHandbookViewPage')}
        </AdminButton>
      }
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="settings-file-input"
        onChange={handlePick}
      />

      {handbook ? (
        <div className="settings-handbook">
          <PdfIcon className="settings-handbook-icon" aria-hidden="true" />
          <div className="settings-handbook-text">
            <div className="settings-handbook-name">{handbook.fileName}</div>
            <div className="settings-handbook-meta">
              {formatFileSize(handbook.size)}
              {' · '}
              {t('adminHandbookUploadedAt', {
                time: formatDateTime(handbook.uploadedAt),
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="settings-handbook settings-handbook-empty">
          <PdfIcon className="settings-handbook-icon" aria-hidden="true" />
          <div className="settings-handbook-text">
            <div className="settings-handbook-name">
              {t('adminHandbookEmptyTitle')}
            </div>
            <div className="settings-handbook-meta">
              {t('adminHandbookEmptyDescription')}
            </div>
          </div>
        </div>
      )}

      {uploading && (
        <div className="settings-handbook-progress">
          <LinearProgress
            variant="determinate"
            color="secondary"
            value={percent}
            aria-label={t('adminHandbookUploading')}
          />
          <span>{t('adminHandbookUploadingPercent', { percent })}</span>
        </div>
      )}

      {error && (
        <Alert severity="error" className="settings-handbook-alert">
          {error}
        </Alert>
      )}

      <div className="settings-handbook-actions">
        <AdminButton
          variant={handbook ? 'outlined' : 'contained'}
          startIcon={<UploadIcon />}
          loading={uploading}
          onClick={() => inputRef.current && inputRef.current.click()}
        >
          {t(handbook ? 'adminHandbookReplace' : 'adminHandbookUpload')}
        </AdminButton>
        {handbook && (
          <AdminButton
            variant="text"
            danger
            startIcon={<DeleteIcon />}
            disabled={uploading}
            onClick={() => {
              setDeleteError('');
              setConfirmDelete(true);
            }}
          >
            {t('adminHandbookDelete')}
          </AdminButton>
        )}
        <span className="settings-handbook-hint">{t('adminHandbookHint')}</span>
      </div>

      <AdminConfirmDialog
        open={!!pendingFile}
        title={t('adminHandbookReplaceTitle')}
        confirmLabel={t('adminHandbookReplaceConfirm')}
        onConfirm={() => upload(pendingFile)}
        onClose={() => setPendingFile(null)}
      >
        {pendingFile && handbook && (
          <p>
            {t('adminHandbookReplaceText', {
              current: handbook.fileName,
              next: pendingFile.name,
            })}
          </p>
        )}
      </AdminConfirmDialog>

      <AdminConfirmDialog
        open={confirmDelete}
        danger
        title={t('adminHandbookDeleteTitle')}
        confirmLabel={t('adminHandbookDeleteConfirm')}
        loading={deleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      >
        <p>
          {t('adminHandbookDeleteText', {
            name: handbook ? handbook.fileName : '',
          })}
        </p>
      </AdminConfirmDialog>
    </AdminCard>
  );
};

export default HandbookCard;
