import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContentCopyRounded, CheckRounded } from '@mui/icons-material';
import { copyText } from '@src/utils/clipboard';
import { StyledPublicSbdTicket } from './index.style';

const COPIED_RESET_MS = 2500;

// Thẻ hiển thị SBD vòng chung kết (SBD vòng 2) kèm nút sao chép.
const PublicSbdTicket = ({ sbd2, fullName, sbd }) => {
  const { t } = useTranslation();
  const [copyState, setCopyState] = useState('idle');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const copied = await copyText(sbd2);
    setCopyState(copied ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState('idle'), COPIED_RESET_MS);
  };

  return (
    <StyledPublicSbdTicket>
      <div className="ticket-main">
        <p className="ticket-label">{t('pubSbd2Label')}</p>
        <p className="ticket-number" translate="no">
          {sbd2}
        </p>
        <button type="button" className="ticket-copy" onClick={handleCopy}>
          {copyState === 'copied' ? (
            <CheckRounded aria-hidden="true" />
          ) : (
            <ContentCopyRounded aria-hidden="true" />
          )}
          <span>
            {copyState === 'copied' ? t('pubCopied') : t('pubCopySbd2')}
          </span>
        </button>
        <span className="ticket-live" role="status">
          {copyState === 'copied' && t('pubCopiedAnnounce', { sbd2 })}
          {copyState === 'failed' && t('pubCopyFailed')}
        </span>
      </div>
      <div className="ticket-stub">
        {fullName && (
          <p className="ticket-stub-row">
            <span className="ticket-stub-label">{t('pubFieldFullName')}</span>
            <span className="ticket-stub-value">{fullName}</span>
          </p>
        )}
        {sbd && (
          <p className="ticket-stub-row">
            <span className="ticket-stub-label">{t('pubSbd1Short')}</span>
            <span className="ticket-stub-value" translate="no">
              {sbd}
            </span>
          </p>
        )}
        <p className="ticket-note">{t('pubSbd2Note')}</p>
      </div>
    </StyledPublicSbdTicket>
  );
};

export default PublicSbdTicket;
