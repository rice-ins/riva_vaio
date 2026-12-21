import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowForwardRounded,
  CardMembershipOutlined,
  CheckCircleRounded,
  FavoriteBorderRounded,
  HourglassTopRounded,
  HowToRegOutlined,
  ScheduleRounded,
} from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicInfoList from '@src/new-components/PublicInfoList';
import PublicNotice from '@src/new-components/PublicNotice';
import PublicSbdTicket from '@src/new-components/PublicSbdTicket';
import ROUTE from '@src/constants/route';
import { REGISTRATION_STATUS } from '@src/services/guest';
import { isoToDisplayDate } from '@src/utils/date';
import CertificateDownload from './CertificateDownload';

const getResultView = (round2Qualified, registered) => {
  if (round2Qualified === true)
    return {
      className: 'result-row-success',
      icon: CheckCircleRounded,
      title: 'lookupQualifiedTitle',
      // Đã có đăng ký thì không mời "hoàn tất đăng ký" nữa.
      text: registered
        ? 'lookupQualifiedRegisteredText'
        : 'lookupQualifiedText',
    };
  if (round2Qualified === false)
    return {
      className: 'result-row-neutral',
      icon: FavoriteBorderRounded,
      title: 'lookupNotQualifiedTitle',
      text: 'lookupNotQualifiedText',
    };
  return {
    className: 'result-row-pending',
    icon: ScheduleRounded,
    title: 'lookupUnpublishedTitle',
    text: 'lookupUnpublishedText',
  };
};

const LookupResult = ({ data, headingRef }) => {
  const { t } = useTranslation();
  const {
    sbd,
    fullName,
    dob,
    grade,
    school,
    province,
    region,
    round2Qualified,
    certificateAvailable,
    registration,
  } = data;

  const registrationUrl = `${ROUTE.REGISTRATION}?sbd=${encodeURIComponent(
    sbd,
  )}`;
  const result = getResultView(round2Qualified, Boolean(registration));
  const ResultIcon = result.icon;
  const status = registration && registration.status;
  const showRegistration = Boolean(registration) || round2Qualified === true;

  const infoItems = [
    { key: 'dob', label: t('pubFieldDob'), value: isoToDisplayDate(dob) },
    { key: 'grade', label: t('pubFieldGrade'), value: grade },
    { key: 'school', label: t('pubFieldSchool'), value: school, wide: true },
    { key: 'province', label: t('pubFieldProvince'), value: province },
    { key: 'region', label: t('pubFieldRegion'), value: region },
  ];

  return (
    <article className="result-card">
      <header className="result-head">
        <p className="result-head-label">{t('lookupCandidate')}</p>
        <h2 className="result-name" ref={headingRef} tabIndex={-1}>
          {fullName}
        </h2>
        <p className="result-sbd">
          <span>{t('pubSbd1Short')}</span>
          <strong translate="no">{sbd}</strong>
        </p>
      </header>

      <div className="result-section">
        <PublicInfoList items={infoItems} />
      </div>

      <section className="result-section" aria-labelledby="lookup-result-h">
        <h3 id="lookup-result-h" className="result-section-title">
          {t('lookupRound1Heading')}
        </h3>
        <div className={`result-row ${result.className}`}>
          <ResultIcon className="result-row-icon" aria-hidden="true" />
          <div className="result-row-body">
            <p className="result-row-title">{t(result.title)}</p>
            <p className="result-row-text">{t(result.text)}</p>
          </div>
        </div>
      </section>

      <section className="result-section" aria-labelledby="lookup-cert-h">
        <h3 id="lookup-cert-h" className="result-section-title">
          {t('lookupCertificateHeading')}
        </h3>
        <div className="result-row result-row-plain">
          <CardMembershipOutlined
            className="result-row-icon"
            aria-hidden="true"
          />
          <div className="result-row-body">
            <p className="result-row-title">
              {t(
                certificateAvailable
                  ? 'lookupCertificateReadyTitle'
                  : 'lookupCertificateMissingTitle',
              )}
            </p>
            <p className="result-row-text">
              {t(
                certificateAvailable
                  ? 'lookupCertificateReadyText'
                  : 'lookupCertificateMissingText',
              )}
            </p>
            {certificateAvailable && <CertificateDownload sbd={sbd} />}
          </div>
        </div>
      </section>

      {showRegistration && (
        <section className="result-section" aria-labelledby="lookup-reg-h">
          <h3 id="lookup-reg-h" className="result-section-title">
            {t('lookupRegistrationHeading')}
          </h3>

          {!registration && (
            <div className="result-row result-row-cta">
              <HowToRegOutlined
                className="result-row-icon"
                aria-hidden="true"
              />
              <div className="result-row-body">
                <p className="result-row-title">{t('lookupRegNoneTitle')}</p>
                <p className="result-row-text">{t('lookupRegNoneText')}</p>
                <div className="result-row-action">
                  <Button
                    component={Link}
                    to={registrationUrl}
                    endIcon={<ArrowForwardRounded />}
                  >
                    {t('lookupRegNoneCta')}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {status === REGISTRATION_STATUS.PENDING && (
            <PublicNotice
              tone="info"
              icon={HourglassTopRounded}
              title={t('pubRegPendingTitle')}
            >
              <p>{t('pubRegPendingText')}</p>
            </PublicNotice>
          )}

          {status === REGISTRATION_STATUS.APPROVED && (
            <>
              <p className="result-approved-text">
                {t('lookupRegApprovedText')}
              </p>
              <PublicSbdTicket
                sbd2={registration.sbd2}
                fullName={fullName}
                sbd={sbd}
              />
            </>
          )}

          {status === REGISTRATION_STATUS.REJECTED && (
            <PublicNotice
              tone="error"
              title={t('pubRegRejectedTitle')}
              action={
                <Button
                  component={Link}
                  to={registrationUrl}
                  endIcon={<ArrowForwardRounded />}
                >
                  {t('pubRegAgainCta')}
                </Button>
              }
            >
              <p>
                <strong>{t('pubRejectReasonLabel')}</strong>{' '}
                {registration.rejectReason || t('pubRejectReasonEmpty')}
              </p>
              <p>{t('pubRegRejectedText')}</p>
            </PublicNotice>
          )}
        </section>
      )}
    </article>
  );
};

export default LookupResult;
