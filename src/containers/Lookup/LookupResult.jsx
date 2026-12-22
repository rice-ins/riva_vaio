import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  CardMembershipOutlined,
  CheckCircleRounded,
  FavoriteBorderRounded,
  ScheduleRounded,
} from '@mui/icons-material';
import PublicInfoList from '@src/new-components/PublicInfoList';
import PublicNotice from '@src/new-components/PublicNotice';
import PublicSbdTicket from '@src/new-components/PublicSbdTicket';
import { isoToDisplayDate } from '@src/utils/date';
import CertificateDownload from './CertificateDownload';
import EditRequest from './EditRequest';

const getResultView = (round2Qualified) => {
  if (round2Qualified === true)
    return {
      className: 'result-row-success',
      icon: CheckCircleRounded,
      title: 'lookupQualifiedTitle',
      text: 'lookupQualifiedText',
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

const LookupResult = ({ data, headingRef, onEditRequested }) => {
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
    sbd2,
    certificateAvailable,
  } = data;

  const result = getResultView(round2Qualified);
  const ResultIcon = result.icon;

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
        <EditRequest candidate={data} onSubmitted={onEditRequested} />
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
        {round2Qualified === true && (
          <div className="result-sbd2">
            {sbd2 ? (
              <PublicSbdTicket sbd2={sbd2} fullName={fullName} sbd={sbd} />
            ) : (
              <PublicNotice tone="info" title={t('lookupSbd2MissingTitle')}>
                <p>{t('lookupSbd2MissingText')}</p>
              </PublicNotice>
            )}
          </div>
        )}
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
    </article>
  );
};

export default LookupResult;
