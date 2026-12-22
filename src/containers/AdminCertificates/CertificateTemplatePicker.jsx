import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert } from '@mui/material';
import { PictureAsPdfOutlined as TemplateIcon } from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import useCertificateTemplate from '@src/hooks/useCertificateTemplate';
import { readTemplate } from '@src/services/certificateGenerate';
import { StyledCertificateTemplatePicker } from './index.style';

// Nút chọn phôi PDF trên máy + tên phôi đang dùng + cảnh báo phôi lạ.
// Phôi đã chọn dùng chung cho mọi chỗ tạo giấy (useCertificateTemplate).
const CertificateTemplatePicker = ({ disabled, className }) => {
  const { t } = useTranslation();
  const [template, setTemplate] = useCertificateTemplate();
  const inputRef = useRef(null);
  const mountedRef = useRef(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(
    () => () => {
      mountedRef.current = false;
    },
    [],
  );

  const handleFile = async (event) => {
    const file = event.target.files && event.target.files[0];
    // Cho phép chọn lại đúng file đó sau khi đã sửa.
    // eslint-disable-next-line no-param-reassign
    event.target.value = '';
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      setTemplate(await readTemplate(file));
    } catch (readError) {
      setTemplate(null);
      if (mountedRef.current) setError(t('adminCertGenTemplateInvalid'));
    }
    if (mountedRef.current) setLoading(false);
  };

  const warning =
    template &&
    (!template.sizeMatches || template.pageCount > 1) &&
    t(
      template.sizeMatches
        ? 'adminCertGenTemplateMultiPage'
        : 'adminCertGenTemplateSize',
    );

  return (
    <StyledCertificateTemplatePicker className={className}>
      <div className="template-row">
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          hidden
          onChange={handleFile}
        />
        <AdminButton
          variant="outlined"
          startIcon={<TemplateIcon />}
          loading={loading}
          disabled={disabled}
          onClick={() => inputRef.current.click()}
        >
          {template
            ? t('adminCertGenTemplateChange')
            : t('adminCertGenTemplatePick')}
        </AdminButton>
        <span className="template-name">
          {template ? template.fileName : t('adminCertGenTemplateNone')}
        </span>
      </div>
      {error && (
        <Alert severity="error" className="template-alert">
          {error}
        </Alert>
      )}
      {warning && (
        <Alert severity="warning" className="template-alert">
          {warning}
        </Alert>
      )}
    </StyledCertificateTemplatePicker>
  );
};

export default CertificateTemplatePicker;
