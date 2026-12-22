import React, { useEffect, useRef, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import queryString from 'query-string';
import { Skeleton } from '@mui/material';
import apis from '@src/apis';
import ROUTE from '@src/constants/route';
import PublicPageHeader from '@src/new-components/PublicPageHeader';
import PublicSbdForm from '@src/new-components/PublicSbdForm';
import PublicNotice from '@src/new-components/PublicNotice';
import { GUEST_ERROR, normalizeSbd, parseApiError } from '@src/services/guest';
import usePageTitle from '@src/hooks/usePageTitle';
import LookupResult from './LookupResult';
import { StyledLookup } from './index.style';

const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

const ERROR_TITLE = {
  [GUEST_ERROR.LOOKUP_CLOSED]: 'lookupClosedTitle',
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyTitle',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkTitle',
  [GUEST_ERROR.CAPTCHA_REQUIRED]: 'pubErrorCaptchaTitle',
  [GUEST_ERROR.CAPTCHA_INVALID]: 'pubErrorCaptchaTitle',
  [GUEST_ERROR.CAPTCHA_UNAVAILABLE]: 'pubErrorCaptchaTitle',
};

const ERROR_TEXT = {
  [GUEST_ERROR.LOOKUP_CLOSED]: 'lookupClosedText',
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyText',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkText',
  [GUEST_ERROR.CAPTCHA_REQUIRED]: 'pubErrorCaptchaText',
  [GUEST_ERROR.CAPTCHA_INVALID]: 'pubErrorCaptchaText',
  [GUEST_ERROR.CAPTCHA_UNAVAILABLE]: 'pubErrorCaptchaUnavailableText',
};

const IDLE_HINTS = [
  'lookupIdleResult',
  'lookupIdleCertificate',
  'lookupIdleSbd2',
];

const Lookup = () => {
  const { t } = useTranslation();
  usePageTitle(t('pubDocTitle', { page: t('lookupTitle') }));
  const history = useHistory();
  const location = useLocation();
  const [initialSbd] = useState(() =>
    normalizeSbd(queryString.parse(location.search).sbd),
  );
  const [state, setState] = useState({ status: STATUS.IDLE });
  const requestId = useRef(0);
  const resultRef = useRef(null);
  const shouldFocusResult = useRef(false);

  const runLookup = async (sbd, captchaToken) => {
    requestId.current += 1;
    const currentId = requestId.current;
    setState({ status: STATUS.LOADING, sbd });
    try {
      const response = await apis.guest.lookup(sbd, captchaToken);
      if (currentId !== requestId.current) return;
      setState({ status: STATUS.SUCCESS, sbd, data: response.result });
    } catch (error) {
      if (currentId !== requestId.current) return;
      setState({ status: STATUS.ERROR, sbd, error: parseApiError(error) });
    }
  };

  // Tra cứu từ ?sbd= do PublicSbdForm tự gửi (autoSubmit) sau khi có captcha.
  useEffect(
    () => () => {
      // Bỏ qua phản hồi về sau khi đã rời trang.
      requestId.current += 1;
    },
    [],
  );

  // Sau khi người dùng tự bấm tra cứu, đưa focus tới kết quả để trình đọc màn
  // hình đọc ngay. Không cướp focus khi trang tự tra từ ?sbd=.
  useEffect(() => {
    if (state.status !== STATUS.SUCCESS || !shouldFocusResult.current) return;
    shouldFocusResult.current = false;
    if (resultRef.current) resultRef.current.focus();
  }, [state.status]);

  const handleSubmit = (sbd, captchaToken, { auto } = {}) => {
    if (!auto) {
      shouldFocusResult.current = true;
      history.replace({
        pathname: ROUTE.LOOKUP,
        search: `?sbd=${encodeURIComponent(sbd)}`,
      });
    }
    runLookup(sbd, captchaToken);
  };

  const handleEditRequested = (editRequest) =>
    setState((current) => ({
      ...current,
      data: { ...current.data, editRequest },
    }));

  const { status, error, data, sbd } = state;
  const notFound =
    status === STATUS.ERROR && error.kind === GUEST_ERROR.CANDIDATE_NOT_FOUND;

  return (
    <StyledLookup>
      <PublicPageHeader
        eyebrow={t('lookupEyebrow')}
        title={t('lookupTitle')}
        description={t('lookupDescription')}
      />

      <div className="lookup-container">
        <section className="lookup-card" aria-label={t('lookupFormLabel')}>
          <PublicSbdForm
            id="lookup-sbd"
            initialValue={initialSbd}
            autoSubmit
            loading={status === STATUS.LOADING}
            error={notFound ? t('pubErrorNotFound', { sbd }) : ''}
            submitLabel={t('lookupSubmit')}
            onSubmit={handleSubmit}
          />
        </section>

        <div className="lookup-result" aria-live="polite">
          {status === STATUS.IDLE && (
            <div className="lookup-idle">
              <p className="lookup-idle-title">{t('lookupIdleTitle')}</p>
              <ul className="lookup-idle-list">
                {IDLE_HINTS.map((hint) => (
                  <li key={hint}>{t(hint)}</li>
                ))}
              </ul>
            </div>
          )}

          {status === STATUS.LOADING && (
            <div className="lookup-skeleton" aria-busy="true">
              <span className="lookup-visually-hidden">
                {t('lookupLoading')}
              </span>
              <Skeleton variant="text" width="38%" height={22} />
              <Skeleton variant="text" width="64%" height={44} />
              <div className="lookup-skeleton-grid">
                <Skeleton variant="rectangular" height={48} />
                <Skeleton variant="rectangular" height={48} />
                <Skeleton variant="rectangular" height={48} />
                <Skeleton variant="rectangular" height={48} />
              </div>
              <Skeleton variant="rectangular" height={88} />
            </div>
          )}

          {status === STATUS.ERROR && notFound && (
            <PublicNotice
              tone="neutral"
              title={t('lookupNotFoundTitle')}
              className="lookup-notice"
            >
              <p>{t('lookupNotFoundText')}</p>
            </PublicNotice>
          )}

          {status === STATUS.ERROR && !notFound && (
            <PublicNotice
              tone={
                error.kind === GUEST_ERROR.LOOKUP_CLOSED ? 'warning' : 'error'
              }
              role="alert"
              title={t(ERROR_TITLE[error.kind] || 'pubErrorUnknownTitle')}
              className="lookup-notice"
            >
              <p>{t(ERROR_TEXT[error.kind] || 'pubErrorUnknownText')}</p>
            </PublicNotice>
          )}

          {status === STATUS.SUCCESS && (
            <LookupResult
              data={data}
              headingRef={resultRef}
              onEditRequested={handleEditRequested}
            />
          )}
        </div>
      </div>
    </StyledLookup>
  );
};

export default Lookup;
