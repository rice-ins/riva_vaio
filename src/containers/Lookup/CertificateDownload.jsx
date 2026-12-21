import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CircularProgress } from '@mui/material';
import { DownloadRounded } from '@mui/icons-material';
import apis from '@src/apis';
import Button from '@src/new-components/Button';
import PublicNotice from '@src/new-components/PublicNotice';
import {
  GUEST_ERROR,
  getCertificateUrl,
  parseApiError,
} from '@src/services/guest';
import { saveBlobResponse } from '@src/utils/file';

const ERROR_TITLE = {
  [GUEST_ERROR.CERTIFICATE_CLOSED]: 'lookupCertificateClosedTitle',
  [GUEST_ERROR.CERTIFICATE_NOT_FOUND]: 'lookupCertificateNotFoundTitle',
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyTitle',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkTitle',
};

const ERROR_TEXT = {
  [GUEST_ERROR.CERTIFICATE_CLOSED]: 'lookupCertificateClosedText',
  [GUEST_ERROR.CERTIFICATE_NOT_FOUND]: 'lookupCertificateNotFoundText',
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyText',
  [GUEST_ERROR.NETWORK]: 'lookupCertificateNetworkText',
};

// Nút tải chứng chỉ. Tải qua API để báo lỗi ngay trong trang khi Ban Tổ chức
// vừa khóa tải (403 CERTIFICATE_CLOSED) hoặc tệp không còn (404
// CERTIFICATE_NOT_FOUND), thay vì mở một tab chỉ có JSON lỗi. href vẫn trỏ
// tới file để "mở trong tab mới" / "lưu liên kết" của trình duyệt dùng được.
const CertificateDownload = ({ sbd }) => {
  const { t } = useTranslation();
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  useEffect(
    () => () => {
      mounted.current = false;
    },
    [],
  );

  const handleClick = async (event) => {
    event.preventDefault();
    if (downloading) return;
    setDownloading(true);
    setError(null);
    try {
      const response = await apis.guest.downloadCertificate(sbd);
      saveBlobResponse(response, `${sbd}.pdf`);
    } catch (requestError) {
      if (mounted.current) setError(parseApiError(requestError));
    } finally {
      if (mounted.current) setDownloading(false);
    }
  };

  return (
    <>
      <div className="result-row-action">
        <Button
          component="a"
          href={getCertificateUrl(sbd)}
          onClick={handleClick}
          aria-busy={downloading}
          startIcon={
            downloading ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <DownloadRounded />
            )
          }
        >
          {downloading
            ? t('lookupCertificateDownloading')
            : t('lookupCertificateDownload')}
        </Button>
      </div>
      {error && (
        <PublicNotice
          tone={
            error.kind === GUEST_ERROR.CERTIFICATE_CLOSED ? 'warning' : 'error'
          }
          role="alert"
          className="result-download-error"
          title={t(ERROR_TITLE[error.kind] || 'pubErrorUnknownTitle')}
        >
          <p>{t(ERROR_TEXT[error.kind] || 'pubErrorUnknownText')}</p>
        </PublicNotice>
      )}
    </>
  );
};

export default CertificateDownload;
