import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@mui/material';
import { DownloadRounded, PictureAsPdfOutlined } from '@mui/icons-material';
import apis from '@src/apis';
import Button from '@src/new-components/Button';
import { getHandbookUrl } from '@src/services/guest';
import { isoToDisplayDate } from '@src/utils/date';
import { formatFileSize } from '@src/utils/file';

// Khối tải sổ tay PDF ở cuối trang. Chỉ hiện nút khi admin đã upload file
// (GET /public/config trả handbook khác null); lỗi mạng coi như chưa có file.
const DownloadBlock = ({ id }) => {
  const { t } = useTranslation();
  const [state, setState] = useState({ loading: true, handbook: null });

  useEffect(() => {
    let active = true;
    apis.guest
      .getConfig()
      .then((response) => {
        if (!active) return;
        const { handbook } = response.result || {};
        setState({ loading: false, handbook: handbook || null });
      })
      .catch(() => {
        if (active) setState({ loading: false, handbook: null });
      });
    return () => {
      active = false;
    };
  }, []);

  const { loading, handbook } = state;
  const meta = handbook
    ? [
        'PDF',
        formatFileSize(handbook.size),
        handbook.uploadedAt &&
          t('hbDownloadUpdated', {
            date: isoToDisplayDate(handbook.uploadedAt),
          }),
      ].filter(Boolean)
    : [];

  return (
    <section id={id} className="hb-download" aria-labelledby={`${id}-title`}>
      <div className="hb-download-icon" aria-hidden="true">
        <PictureAsPdfOutlined />
      </div>
      <div className="hb-download-body">
        <h2 id={`${id}-title`} className="hb-download-title" tabIndex={-1}>
          {t('hbDownloadTitle')}
        </h2>
        <p className="hb-download-text">{t('hbDownloadText')}</p>

        <div className="hb-download-state" aria-live="polite">
          {loading && (
            <div aria-busy="true">
              <Skeleton
                className="hb-download-skeleton"
                variant="text"
                width="70%"
                height={24}
              />
              <Skeleton
                className="hb-download-skeleton"
                variant="rectangular"
                width={220}
                height={48}
              />
            </div>
          )}

          {!loading && handbook && (
            <>
              <p className="hb-download-file">
                <span className="hb-download-name" translate="no">
                  {handbook.fileName}
                </span>
                <span className="hb-download-meta">{meta.join(' · ')}</span>
              </p>
              <Button
                component="a"
                href={getHandbookUrl()}
                target="_blank"
                rel="noopener noreferrer"
                download={handbook.fileName || true}
                startIcon={<DownloadRounded />}
              >
                {t('hbDownloadButton')}
              </Button>
            </>
          )}

          {!loading && !handbook && (
            <p className="hb-download-empty">{t('hbDownloadEmpty')}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default DownloadBlock;
