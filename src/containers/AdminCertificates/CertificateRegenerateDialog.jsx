import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
} from '@mui/material';
import apis from '@src/apis';
import AdminButton from '@src/new-components/AdminButton';
import useAdminNotify from '@src/hooks/useAdminNotify';
import useCertificateTemplate from '@src/hooks/useCertificateTemplate';
import { generateCertificate } from '@src/services/certificateGenerate';
import CertificateTemplatePicker from './CertificateTemplatePicker';
import { StyledCertificateRegenerateDialog } from './index.style';

// Tạo lại giấy chứng nhận cho một thí sinh theo thông tin hiện tại (sau khi
// sửa họ tên, lớp, trường). Tạo bản xem trước, admin bấm Lưu thì file mới
// thay file cũ trên server (cùng tên <SBD>.pdf).
// `edited`: mở ngay sau khi sửa thông tin, hiện lời nhắc giấy đang theo
// thông tin cũ.
const CertificateRegenerateDialog = ({
  candidate,
  edited,
  onClose,
  onSaved,
}) => {
  const { t } = useTranslation();
  const { getErrorText, notify } = useAdminNotify();
  const [template] = useCertificateTemplate();
  const [preview, setPreview] = useState(null); // { url, file }
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Có thí sinh và phôi thì tạo bản xem trước; đổi phôi thì tạo lại.
  useEffect(() => {
    setPreview(null);
    setError('');
    setSaving(false);
    if (!candidate || !template) return undefined;

    let active = true;
    let url = null;
    setGenerating(true);
    generateCertificate(candidate, template.bytes)
      .then((file) => {
        if (!active) return;
        url = URL.createObjectURL(file);
        setPreview({ url, file });
      })
      .catch(() => {
        if (active) setError(t('adminCertGenFailed'));
      })
      .finally(() => {
        if (active) setGenerating(false);
      });

    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [candidate, template, t]);

  if (!candidate) return null;

  const handleClose = () => {
    if (!saving) onClose();
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const { result } = await apis.admin.uploadCertificates([preview.file]);
      const matched = (result && result.matched) || [];
      const unmatched = (result && result.unmatched) || [];
      if (matched.length) {
        notify('success', 'adminCertRegenSaved', candidate.sbd);
        onSaved();
        return;
      }
      setError(
        (unmatched[0] && unmatched[0].reason) || t('adminCertRegenUnmatched'),
      );
    } catch (requestError) {
      setError(getErrorText(requestError, 'adminCertGenFailed'));
    }
    setSaving(false);
  };

  return (
    <StyledCertificateRegenerateDialog
      open
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="certificate-regenerate-title"
    >
      <DialogTitle id="certificate-regenerate-title">
        {t('adminCertRegenTitle')}
      </DialogTitle>
      <DialogContent>
        {edited && (
          <Alert severity="info" className="dialog-alert regen-edited">
            {t('adminCertRegenEdited')}
          </Alert>
        )}
        <p className="dialog-text regen-text">
          {t('adminCertRegenText', {
            sbd: candidate.sbd,
            name: candidate.fullName,
          })}
        </p>

        <CertificateTemplatePicker
          className="regen-template"
          disabled={saving}
        />

        {!template && (
          <p className="dialog-text dialog-muted">
            {t('adminCertRegenPickTemplate')}
          </p>
        )}
        {generating && (
          <div className="regen-progress">
            <LinearProgress color="secondary" />
            <span>{t('adminCertRegenGenerating')}</span>
          </div>
        )}
        {preview && !generating && (
          <iframe
            className="regen-preview"
            title={t('adminCertGenPreview')}
            src={preview.url}
          />
        )}
        {error && (
          <Alert severity="error" className="dialog-alert">
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <AdminButton variant="text" disabled={saving} onClick={handleClose}>
          {edited ? t('adminCertRegenLater') : t('adminClose')}
        </AdminButton>
        <AdminButton
          loading={saving}
          disabled={!preview || generating}
          onClick={handleSave}
        >
          {t('adminCertRegenSave')}
        </AdminButton>
      </DialogActions>
    </StyledCertificateRegenerateDialog>
  );
};

export default CertificateRegenerateDialog;
