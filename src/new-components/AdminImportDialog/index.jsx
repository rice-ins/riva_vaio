import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircleOutlineRounded as SuccessIcon,
  DescriptionOutlined as FileIcon,
} from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import AdminFileDropzone from '@src/new-components/AdminFileDropzone';
import { getApiError } from '@src/utils/apiError';
import { MB, formatFileSize } from '@src/utils/adminFile';
import useAdminNotify from '@src/hooks/useAdminNotify';
import { StyledAdminImportDialog } from './index.style';

const XLSX_ACCEPT =
  '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
// Giới hạn của server cho file Excel (API.md, "Giới hạn").
const MAX_XLSX_SIZE = 10 * MB;
const MAX_ERROR_ROWS = 200;

const STEP = { PICK: 'pick', PREVIEW: 'preview', DONE: 'done' };

// Nhập file Excel theo hai bước: kiểm tra thử (dryRun=true, không ghi gì) →
// xem tóm tắt và danh sách dòng lỗi → xác nhận mới ghi (dryRun=false).
// - request(file, dryRun): gọi API, trả promise { status, result }.
// - getSummary(result): [{ label, value, tone }] cho các ô tóm tắt.
// - guide: hướng dẫn định dạng file; options: tùy chọn thêm ở bước chọn file.
// - renderExtra(result): nội dung thêm dưới phần tóm tắt.
const AdminImportDialog = ({
  open,
  title,
  guide,
  options,
  confirmLabel,
  confirmNote,
  successText,
  request,
  getSummary,
  renderExtra,
  onImported,
  onClose,
}) => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const [step, setStep] = useState(STEP.PICK);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setStep(STEP.PICK);
      setFile(null);
      setResult(null);
      setBusy(false);
      setError('');
    }
  }, [open]);

  const handleClose = () => {
    if (!busy) onClose();
  };

  const handlePick = ([picked]) => {
    setError('');
    if (!/\.xlsx$/i.test(picked.name)) {
      setFile(null);
      setError(t('adminImportOnlyXlsx'));
      return;
    }
    if (picked.size > MAX_XLSX_SIZE) {
      setFile(null);
      setError(t('adminImportTooLarge', { size: formatFileSize(picked.size) }));
      return;
    }
    setFile(picked);
  };

  const run = async (dryRun) => {
    setBusy(true);
    setError('');
    try {
      const { result: data } = await request(file, dryRun);
      setResult(data);
      if (dryRun) {
        setStep(STEP.PREVIEW);
      } else {
        setStep(STEP.DONE);
        onImported(data);
      }
    } catch (requestError) {
      // IMPORT_HAS_ERRORS vẫn kèm result: hiện lại danh sách dòng lỗi.
      const { result: data } = getApiError(requestError);
      if (data && Array.isArray(data.errors)) {
        setResult(data);
        setStep(STEP.PREVIEW);
      }
      setError(getErrorText(requestError, 'adminImportFailed'));
    }
    setBusy(false);
  };

  const handleBack = () => {
    setStep(STEP.PICK);
    setResult(null);
    setError('');
  };

  const errors = (result && result.errors) || [];
  const hasErrors = errors.length > 0;
  const summary = result ? getSummary(result) : [];
  const nothingToImport = !!result && !hasErrors && !result.total;

  const renderSummary = () => (
    <dl className="import-summary">
      {summary.map(({ label, value, tone }) => (
        <div
          key={label}
          className={`import-summary-item import-summary-${tone || 'neutral'}`}
        >
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <StyledAdminImportDialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="admin-import-dialog-title"
    >
      <DialogTitle id="admin-import-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <ol className="import-steps" aria-label={t('adminImportSteps')}>
          {[STEP.PICK, STEP.PREVIEW, STEP.DONE].map((item, index) => (
            <li
              key={item}
              className={item === step ? 'import-step-active' : ''}
              aria-current={item === step ? 'step' : undefined}
            >
              <span className="import-step-index">{index + 1}</span>
              {t(`adminImportStep_${item}`)}
            </li>
          ))}
        </ol>

        {step === STEP.PICK && (
          <>
            {guide}
            <AdminFileDropzone
              accept={XLSX_ACCEPT}
              disabled={busy}
              compact
              title={t('adminImportPickTitle')}
              hint={t('adminImportPickHint')}
              onFiles={handlePick}
            />
            {file && (
              <div className="import-file">
                <FileIcon fontSize="small" aria-hidden="true" />
                <span className="import-file-name">{file.name}</span>
                <span className="import-file-size">
                  {formatFileSize(file.size)}
                </span>
              </div>
            )}
            {options && (
              <fieldset className="import-options" disabled={busy}>
                {options}
              </fieldset>
            )}
          </>
        )}

        {step === STEP.PREVIEW && result && (
          <>
            <div className="import-file">
              <FileIcon fontSize="small" aria-hidden="true" />
              <span className="import-file-name">{file && file.name}</span>
            </div>
            {renderSummary()}
            {renderExtra && renderExtra(result)}
            {hasErrors && (
              <>
                <Alert severity="error" className="import-alert">
                  {t('adminImportHasErrors', { total: errors.length })}
                </Alert>
                <div className="import-errors">
                  <table>
                    <thead>
                      <tr>
                        <th>{t('adminImportErrorRow')}</th>
                        <th>{t('adminFieldSbd')}</th>
                        <th>{t('adminImportErrorMessage')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {errors.slice(0, MAX_ERROR_ROWS).map((item, index) => (
                        // eslint-disable-next-line react/no-array-index-key
                        <tr key={`${item.row}-${index}`}>
                          <td>{item.row}</td>
                          <td>{item.sbd || '—'}</td>
                          <td className="import-error-message">
                            {item.message}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {errors.length > MAX_ERROR_ROWS && (
                  <p className="import-note">
                    {t('adminImportErrorsTruncated', {
                      shown: MAX_ERROR_ROWS,
                      total: errors.length,
                    })}
                  </p>
                )}
              </>
            )}
            {!hasErrors && nothingToImport && (
              <Alert severity="warning" className="import-alert">
                {t('adminImportEmptyFile')}
              </Alert>
            )}
            {!hasErrors && !nothingToImport && (
              <Alert severity="info" className="import-alert">
                {confirmNote || t('adminImportReady')}
              </Alert>
            )}
          </>
        )}

        {step === STEP.DONE && result && (
          <>
            <div className="import-done" role="status">
              <SuccessIcon aria-hidden="true" />
              <span>{successText || t('adminImportDone')}</span>
            </div>
            {renderSummary()}
            {renderExtra && renderExtra(result)}
          </>
        )}

        {error && (
          <Alert severity="error" className="import-alert">
            {error}
          </Alert>
        )}
        {busy && (
          <LinearProgress color="secondary" className="import-progress" />
        )}
      </DialogContent>
      <DialogActions>
        {step === STEP.PICK && (
          <>
            <AdminButton variant="text" onClick={handleClose} disabled={busy}>
              {t('adminCancel')}
            </AdminButton>
            <AdminButton
              loading={busy}
              disabled={!file}
              onClick={() => run(true)}
            >
              {t('adminImportCheck')}
            </AdminButton>
          </>
        )}
        {step === STEP.PREVIEW && (
          <>
            <AdminButton variant="text" onClick={handleClose} disabled={busy}>
              {t('adminCancel')}
            </AdminButton>
            <AdminButton
              variant="outlined"
              onClick={handleBack}
              disabled={busy}
            >
              {t('adminImportPickAnother')}
            </AdminButton>
            <AdminButton
              loading={busy}
              disabled={hasErrors || nothingToImport}
              onClick={() => run(false)}
            >
              {confirmLabel || t('adminImportConfirm')}
            </AdminButton>
          </>
        )}
        {step === STEP.DONE && (
          <AdminButton onClick={handleClose}>{t('adminClose')}</AdminButton>
        )}
      </DialogActions>
    </StyledAdminImportDialog>
  );
};

export default AdminImportDialog;
