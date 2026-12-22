import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Prompt } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  AutoAwesomeOutlined as GenerateIcon,
  VisibilityOutlined as PreviewIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import useAdminNotify from '@src/hooks/useAdminNotify';
import useCertificateTemplate from '@src/hooks/useCertificateTemplate';
import { generateCertificate } from '@src/services/certificateGenerate';
import { saveBlob } from '@src/utils/adminFile';
import CertificateTemplatePicker from './CertificateTemplatePicker';

const SCOPE = { MISSING: 'missing', STALE: 'stale', ALL: 'all' };

const SCOPE_PARAMS = {
  [SCOPE.MISSING]: { hasCertificate: 'false' },
  [SCOPE.STALE]: { certificateStale: 'true' },
  [SCOPE.ALL]: {},
};

const CONFIRM_TEXT = {
  [SCOPE.MISSING]: 'adminCertGenConfirmMissing',
  [SCOPE.STALE]: 'adminCertGenConfirmStale',
  [SCOPE.ALL]: 'adminCertGenConfirmAll',
};

const PAGE_SIZE = 100;
// Tạo xong bao nhiêu file thì gửi một lần (mỗi file khoảng 1.5 MB).
const UPLOAD_CHUNK = 20;

// Lấy toàn bộ danh sách thí sinh trong phạm vi trước khi bắt đầu, để danh
// sách không đổi giữa chừng khi file được tải lên (thí sinh "chưa có" sẽ
// chuyển sang "đã có").
const fetchAllCandidates = async (scope) => {
  const all = [];
  let page = 1;
  for (;;) {
    // eslint-disable-next-line no-await-in-loop
    const { result } = await apis.admin.getCandidates({
      ...SCOPE_PARAMS[scope],
      page,
      limit: PAGE_SIZE,
    });
    const items = (result && result.items) || [];
    const total = (result && result.total) || 0;
    all.push(...items);
    if (items.length === 0 || all.length >= total) return all;
    page += 1;
  }
};

// Tạo giấy chứng nhận thành tích xuất sắc từ phôi admin chọn trên máy, rồi tải lên như upload
// tay. Chạy trong trình duyệt: tạo từng file, gửi theo nhóm 20 file; lỗi thì
// dừng và báo còn bao nhiêu thí sinh chưa xong để bấm chạy lại.
const CertificateGenerate = ({ initialScope, refreshKey, onGenerated }) => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const mountedRef = useRef(true);
  const cancelRef = useRef(false);

  // Phôi chỉ giữ trong bộ nhớ của tab này, không gửi lên server.
  const [template] = useCertificateTemplate();
  const [scope, setScope] = useState(initialScope || SCOPE.MISSING);
  const [counts, setCounts] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(null); // { done, total }
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null); // { url, file }
  const [previewing, setPreviewing] = useState(false);

  useEffect(
    () => () => {
      mountedRef.current = false;
      cancelRef.current = true;
    },
    [],
  );

  const loadCounts = useCallback(async () => {
    try {
      const scopes = Object.values(SCOPE);
      const responses = await Promise.all(
        scopes.map((item) =>
          apis.admin.getCandidates({
            ...SCOPE_PARAMS[item],
            page: 1,
            limit: 1,
          }),
        ),
      );
      if (!mountedRef.current) return;
      setCounts(
        scopes.reduce(
          (acc, item, index) => ({
            ...acc,
            [item]: (responses[index].result || {}).total || 0,
          }),
          {},
        ),
      );
    } catch (requestError) {
      if (mountedRef.current) setCounts({});
    }
  }, []);

  useEffect(() => {
    loadCounts();
  }, [loadCounts, refreshKey]);

  // Đóng / tải lại tab khi đang tạo thì hỏi lại.
  useEffect(() => {
    if (!running) return undefined;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      // eslint-disable-next-line no-param-reassign
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [running]);

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview.url);
    },
    [preview],
  );

  const scopeCount = counts[scope];

  // Lỗi API (axios) đọc message của server; lỗi khi tạo PDF ở trình duyệt
  // (thiếu phôi, font) thì báo chung là không tạo được.
  const errorText = (someError) =>
    someError && someError.isAxiosError
      ? getErrorText(someError, 'adminCertGenFailed')
      : t('adminCertGenFailed');

  const handlePreview = async () => {
    setPreviewing(true);
    setError('');
    try {
      const { result: data } = await apis.admin.getCandidates({
        ...SCOPE_PARAMS[scope],
        page: 1,
        limit: 1,
      });
      const candidate = data && data.items && data.items[0];
      if (candidate) {
        const file = await generateCertificate(candidate, template.bytes);
        if (mountedRef.current)
          setPreview({ url: URL.createObjectURL(file), file, candidate });
      } else if (mountedRef.current) {
        setError(t('adminCertGenNoCandidate'));
      }
    } catch (previewError) {
      if (mountedRef.current) setError(errorText(previewError));
    }
    if (mountedRef.current) setPreviewing(false);
  };

  const handleRun = async () => {
    setConfirmOpen(false);
    setRunning(true);
    setError('');
    setResult(null);
    cancelRef.current = false;

    let candidates = [];
    let done = 0;
    let matched = 0;
    const unmatched = [];
    try {
      candidates = await fetchAllCandidates(scope);
      setProgress({ done: 0, total: candidates.length });

      for (
        let start = 0;
        start < candidates.length && !cancelRef.current;
        start += UPLOAD_CHUNK
      ) {
        const chunk = candidates.slice(start, start + UPLOAD_CHUNK);
        const files = [];
        for (let i = 0; i < chunk.length && !cancelRef.current; i += 1) {
          // Tạo lần lượt để trình duyệt không giữ quá nhiều file cùng lúc.
          // eslint-disable-next-line no-await-in-loop
          files.push(await generateCertificate(chunk[i], template.bytes));
        }
        if (cancelRef.current) break;

        // eslint-disable-next-line no-await-in-loop
        const { result: data } = await apis.admin.uploadCertificates(
          files,
          chunk,
        );
        matched += ((data && data.matched) || []).length;
        unmatched.push(...((data && data.unmatched) || []));
        done += files.length;
        if (mountedRef.current) setProgress({ done, total: candidates.length });
      }
    } catch (runError) {
      if (mountedRef.current) setError(errorText(runError));
    }

    if (!mountedRef.current) return;
    setResult({
      total: candidates.length,
      done,
      matched,
      unmatched,
      cancelled: cancelRef.current,
    });
    setProgress(null);
    setRunning(false);
    if (done > 0) onGenerated();
  };

  const percent =
    progress && progress.total
      ? Math.round((progress.done / progress.total) * 100)
      : 0;

  return (
    <AdminCard
      title={t('adminCertGenTitle')}
      description={t('adminCertGenDescription')}
      className="certificates-generate"
    >
      <Prompt when={running} message={t('adminCertGenLeave')} />

      <CertificateTemplatePicker
        className="generate-template"
        disabled={running}
      />

      <div className="generate-controls">
        <ToggleButtonGroup
          exclusive
          size="small"
          value={scope}
          disabled={running}
          onChange={(event, value) => value && setScope(value)}
          aria-label={t('adminCertGenScope')}
        >
          {Object.values(SCOPE).map((item) => (
            <ToggleButton key={item} value={item}>
              {t(`adminCertGenScope_${item}`, {
                total: item in counts ? counts[item] : '…',
              })}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <div className="generate-actions">
          <AdminButton
            variant="outlined"
            startIcon={<PreviewIcon />}
            loading={previewing}
            disabled={running || !scopeCount || !template}
            onClick={handlePreview}
          >
            {t('adminCertGenPreview')}
          </AdminButton>
          <AdminButton
            startIcon={<GenerateIcon />}
            loading={running}
            disabled={!scopeCount || !template || previewing}
            onClick={() => setConfirmOpen(true)}
          >
            {t('adminCertGenRun', { total: scopeCount || 0 })}
          </AdminButton>
        </div>
      </div>

      {scope === SCOPE.ALL && !running && (
        <p className="generate-note">{t('adminCertGenOverwriteNote')}</p>
      )}

      {running && progress && (
        <div className="generate-progress">
          <LinearProgress
            variant="determinate"
            color="secondary"
            value={percent}
            aria-label={t('adminCertGenTitle')}
          />
          <div className="generate-progress-row">
            <span>
              {t('adminCertGenProgress', {
                done: progress.done,
                total: progress.total,
                percent,
              })}
            </span>
            <AdminButton
              variant="text"
              danger
              onClick={() => {
                cancelRef.current = true;
              }}
            >
              {t('adminCertGenStop')}
            </AdminButton>
          </div>
        </div>
      )}
      {running && !progress && (
        <div className="generate-progress">
          <LinearProgress color="secondary" />
          <span>{t('adminCertGenPreparing')}</span>
        </div>
      )}

      {error && (
        <Alert severity="error" className="generate-alert">
          {error}
          {result &&
            result.done < result.total &&
            ` ${t('adminCertGenRemaining', {
              done: result.done,
              total: result.total - result.done,
            })}`}
        </Alert>
      )}

      {result && !running && !error && (
        <Alert
          severity={
            result.unmatched.length || result.cancelled ? 'warning' : 'success'
          }
          className="generate-alert"
          onClose={() => setResult(null)}
        >
          {t(result.cancelled ? 'adminCertGenStopped' : 'adminCertGenDone', {
            matched: result.matched,
            done: result.done,
            total: result.total,
          })}
          {result.unmatched.length > 0 && (
            <ul className="generate-rejected">
              {result.unmatched.slice(0, 20).map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <li key={`${item.fileName}-${index}`}>
                  <span className="generate-file-name">{item.fileName}</span>
                  {item.reason ? ` — ${item.reason}` : ''}
                </li>
              ))}
            </ul>
          )}
        </Alert>
      )}

      <AdminConfirmDialog
        open={confirmOpen}
        danger={scope === SCOPE.ALL}
        title={t('adminCertGenConfirmTitle')}
        confirmLabel={t('adminCertGenRun', { total: scopeCount || 0 })}
        onConfirm={handleRun}
        onClose={() => setConfirmOpen(false)}
      >
        <p>{t(CONFIRM_TEXT[scope], { total: scopeCount || 0 })}</p>
        <p className="dialog-muted">{t('adminCertGenConfirmNote')}</p>
      </AdminConfirmDialog>

      <Dialog
        open={!!preview}
        onClose={() => setPreview(null)}
        maxWidth="lg"
        fullWidth
        aria-labelledby="certificate-preview-title"
      >
        <DialogTitle id="certificate-preview-title">
          {preview &&
            t('adminCertGenPreviewTitle', {
              sbd: preview.candidate.sbd,
              name: preview.candidate.fullName,
            })}
        </DialogTitle>
        <DialogContent>
          {preview && (
            <iframe
              title={t('adminCertGenPreview')}
              src={preview.url}
              style={{ width: '100%', height: '70vh', border: 0 }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <AdminButton
            variant="text"
            onClick={() => preview && saveBlob(preview.file, preview.file.name)}
          >
            {t('adminDownload')}
          </AdminButton>
          <AdminButton onClick={() => setPreview(null)}>
            {t('adminClose')}
          </AdminButton>
        </DialogActions>
      </Dialog>
    </AdminCard>
  );
};

export default CertificateGenerate;
