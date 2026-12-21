import React, { useEffect, useRef, useState } from 'react';
import { Prompt } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Alert, LinearProgress } from '@mui/material';
import { CloudUploadOutlined as UploadIcon } from '@mui/icons-material';
import apis from '@src/apis';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminFileDropzone from '@src/new-components/AdminFileDropzone';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import useAdminNotify from '@src/hooks/useAdminNotify';
import {
  MAX_FILES_PER_BATCH,
  checkCertificateFiles,
  splitIntoBatches,
  totalSize,
} from '@src/services/certificateUpload';
import { formatFileSize } from '@src/utils/adminFile';

const MAX_LISTED = 300;

// Upload nhiều chứng chỉ PDF. Kiểm tra trước ở trình duyệt, chia lô ≤ 200
// file và gửi lần lượt; lô lỗi thì dừng, giữ phần chưa gửi để thử lại.
const CertificateUpload = ({ onUploaded }) => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const mountedRef = useRef(true);

  const [queue, setQueue] = useState([]);
  const [rejected, setRejected] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(null); // { batch, batches, percent }
  const [error, setError] = useState('');
  const [result, setResult] = useState(null); // { matched, unmatched }

  useEffect(
    () => () => {
      mountedRef.current = false;
    },
    [],
  );

  // Đóng / tải lại tab khi đang gửi thì hỏi lại (lô đang gửi sẽ bị hủy).
  useEffect(() => {
    if (!uploading) return undefined;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      // eslint-disable-next-line no-param-reassign
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [uploading]);

  const handleFiles = (files) => {
    const checked = checkCertificateFiles(files, queue);
    setQueue([...queue, ...checked.accepted]);
    setRejected([...rejected, ...checked.rejected]);
    setError('');
  };

  const handleClearQueue = () => {
    setQueue([]);
    setRejected([]);
    setError('');
  };

  const handleUpload = async () => {
    const batches = splitIntoBatches(queue);
    const allBytes = totalSize(queue) || 1;
    const matched = result ? [...result.matched] : [];
    const unmatched = result ? [...result.unmatched] : [];
    let sentBytes = 0;
    let failedAt = -1;

    setUploading(true);
    setError('');
    setRejected([]);

    for (let index = 0; index < batches.length; index += 1) {
      // Admin đã rời trang (đã xác nhận ở Prompt): không gửi tiếp các lô sau.
      if (!mountedRef.current) break;
      const batch = batches[index];
      const batchBytes = totalSize(batch);
      const base = sentBytes;
      const report = (loaded) =>
        mountedRef.current &&
        setProgress({
          batch: index + 1,
          batches: batches.length,
          percent: Math.min(
            100,
            Math.round(((base + loaded) / allBytes) * 100),
          ),
        });
      report(0);

      try {
        // Gửi lần lượt từng lô để server không phải nhận nhiều request nặng
        // cùng lúc và để biết chính xác lô nào lỗi.
        // eslint-disable-next-line no-await-in-loop
        const { result: data } = await apis.admin.uploadCertificates(
          batch,
          (event) =>
            report(
              event.total
                ? (event.loaded / event.total) * batchBytes
                : event.loaded,
            ),
        );
        matched.push(...((data && data.matched) || []));
        unmatched.push(...((data && data.unmatched) || []));
        sentBytes += batchBytes;
      } catch (requestError) {
        failedAt = index;
        if (mountedRef.current)
          setError(getErrorText(requestError, 'adminUploadFailed'));
        break;
      }
    }

    if (!mountedRef.current) return;

    const remaining = failedAt >= 0 ? batches.slice(failedAt).flat() : [];
    setQueue(remaining);
    setResult({ matched, unmatched });
    setProgress(null);
    setUploading(false);
    if (matched.length || unmatched.length) onUploaded();
  };

  const batchCount = splitIntoBatches(queue).length;
  const matched = (result && result.matched) || [];
  const unmatched = (result && result.unmatched) || [];
  const replacedCount = matched.filter((item) => item.replaced).length;

  return (
    <AdminCard
      title={t('adminCertUploadTitle')}
      description={t('adminCertUploadDescription')}
    >
      {/* Chuyển trang trong admin khi đang gửi thì hỏi lại. */}
      <Prompt when={uploading} message={t('adminLeaveWhileUploading')} />
      <div className="upload-rule">
        <span>{t('adminCertRuleLabel')}</span>
        <code>{t('adminCertRulePattern')}</code>
        <span className="upload-rule-example">{t('adminCertRuleExample')}</span>
      </div>

      <AdminFileDropzone
        accept=".pdf,application/pdf"
        multiple
        disabled={uploading}
        title={t('adminCertDropTitle')}
        hint={t('adminCertDropHint', { max: MAX_FILES_PER_BATCH })}
        onFiles={handleFiles}
      />

      {rejected.length > 0 && (
        <Alert severity="warning" className="upload-alert">
          <strong>
            {t('adminCertRejectedTitle', { total: rejected.length })}
          </strong>
          <ul className="upload-rejected">
            {rejected.slice(0, 20).map(({ fileName, size, reason }, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <li key={`${fileName}-${index}`}>
                <span className="upload-file-name">{fileName}</span>
                {' — '}
                {t(`adminCertReject_${reason}`, { size: formatFileSize(size) })}
              </li>
            ))}
          </ul>
          {rejected.length > 20 &&
            t('adminListMore', { total: rejected.length - 20 })}
        </Alert>
      )}

      {queue.length > 0 && (
        <div className="upload-queue" role="status">
          <div className="upload-queue-text">
            <strong>
              {t('adminCertQueue', {
                total: queue.length,
                size: formatFileSize(totalSize(queue)),
              })}
            </strong>
            {batchCount > 1 && (
              <span>
                {t('adminCertQueueBatches', {
                  batches: batchCount,
                  max: MAX_FILES_PER_BATCH,
                })}
              </span>
            )}
          </div>
          <div className="upload-queue-actions">
            <AdminButton
              variant="text"
              disabled={uploading}
              onClick={handleClearQueue}
            >
              {t('adminCertClearQueue')}
            </AdminButton>
            <AdminButton
              startIcon={<UploadIcon />}
              loading={uploading}
              onClick={handleUpload}
            >
              {t('adminCertUploadButton', { total: queue.length })}
            </AdminButton>
          </div>
        </div>
      )}

      {uploading && progress && (
        <div className="upload-progress">
          <LinearProgress
            variant="determinate"
            color="secondary"
            value={progress.percent}
            aria-label={t('adminCertUploading')}
          />
          <span>
            {t('adminCertProgress', {
              batch: progress.batch,
              batches: progress.batches,
              percent: progress.percent,
            })}
          </span>
        </div>
      )}

      {error && (
        <Alert severity="error" className="upload-alert">
          {error}
          {queue.length > 0 &&
            ` ${t('adminCertRemaining', { total: queue.length })}`}
        </Alert>
      )}

      {result && !uploading && (
        <div className="upload-result">
          <div className="upload-result-header">
            <h3>{t('adminCertResultTitle')}</h3>
            <AdminButton variant="text" onClick={() => setResult(null)}>
              {t('adminCertClearResult')}
            </AdminButton>
          </div>
          <Alert
            severity={unmatched.length ? 'warning' : 'success'}
            className="upload-alert"
          >
            {t('adminCertResultSummary', {
              matched: matched.length,
              replaced: replacedCount,
              unmatched: unmatched.length,
            })}
          </Alert>

          <div className="upload-result-grid">
            <section>
              <h4>
                {t('adminCertUnmatchedTitle', { total: unmatched.length })}
              </h4>
              {unmatched.length === 0 ? (
                <p className="upload-result-empty">
                  {t('adminCertUnmatchedEmpty')}
                </p>
              ) : (
                <ul className="upload-result-list">
                  {unmatched.slice(0, MAX_LISTED).map((item, index) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <li key={`${item.fileName}-${index}`}>
                      <span className="upload-file-name">{item.fileName}</span>
                      {/* Server trả sẵn câu tiếng Việt để hiển thị. */}
                      <span className="upload-result-reason">
                        {item.reason || '—'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {unmatched.length > MAX_LISTED && (
                <p className="upload-result-empty">
                  {t('adminListMore', { total: unmatched.length - MAX_LISTED })}
                </p>
              )}
            </section>
            <section>
              <h4>{t('adminCertMatchedTitle', { total: matched.length })}</h4>
              {matched.length === 0 ? (
                <p className="upload-result-empty">
                  {t('adminCertMatchedEmpty')}
                </p>
              ) : (
                <ul className="upload-result-list">
                  {matched.slice(0, MAX_LISTED).map((item, index) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <li key={`${item.fileName}-${index}`}>
                      <span className="upload-file-name">{item.sbd}</span>
                      <span className="upload-result-name">
                        {item.fullName}
                      </span>
                      {item.replaced && (
                        <AdminStatusChip tone="info">
                          {t('adminCertReplaced')}
                        </AdminStatusChip>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {matched.length > MAX_LISTED && (
                <p className="upload-result-empty">
                  {t('adminListMore', { total: matched.length - MAX_LISTED })}
                </p>
              )}
            </section>
          </div>
        </div>
      )}
    </AdminCard>
  );
};

export default CertificateUpload;
