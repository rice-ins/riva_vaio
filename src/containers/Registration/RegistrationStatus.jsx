import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowForwardRounded,
  FavoriteBorderRounded,
  HourglassTopRounded,
  LockClockOutlined,
} from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicInfoList from '@src/new-components/PublicInfoList';
import PublicNotice from '@src/new-components/PublicNotice';
import PublicSbdTicket from '@src/new-components/PublicSbdTicket';
import ROUTE from '@src/constants/route';
import { GUEST_ERROR } from '@src/services/guest';
import { isoToDisplayDate, isoToDisplayDateTime } from '@src/utils/date';

export const STATUS_KIND = {
  SUBMITTED: 'SUBMITTED',
  UNAVAILABLE: 'UNAVAILABLE',
  REGISTRATION_CLOSED: GUEST_ERROR.REGISTRATION_CLOSED,
  NOT_QUALIFIED: GUEST_ERROR.NOT_QUALIFIED,
  ALREADY_PENDING: GUEST_ERROR.ALREADY_PENDING,
  ALREADY_APPROVED: GUEST_ERROR.ALREADY_APPROVED,
};

const HEADING = {
  [STATUS_KIND.SUBMITTED]: 'regDoneHeading',
  [STATUS_KIND.ALREADY_PENDING]: 'regPendingHeading',
  [STATUS_KIND.ALREADY_APPROVED]: 'regApprovedHeading',
  [STATUS_KIND.NOT_QUALIFIED]: 'regNotQualifiedHeading',
  [STATUS_KIND.REGISTRATION_CLOSED]: 'regClosedHeading',
  [STATUS_KIND.UNAVAILABLE]: 'regUnavailableHeading',
};

const NEXT_STEPS = ['regDoneNext1', 'regDoneNext2', 'regDoneNext3'];

const RegistrationStatus = ({ headingRef, kind, sbd, check, onReset }) => {
  const { t } = useTranslation();
  const candidate = (check && check.candidate) || {};
  const registration = (check && check.registration) || null;
  const lookupUrl = `${ROUTE.LOOKUP}?sbd=${encodeURIComponent(sbd)}`;
  const fullName =
    (registration && registration.fullName) || candidate.fullName;

  const submittedItems = registration
    ? [
        {
          key: 'fullName',
          label: t('pubFieldFullName'),
          value: registration.fullName,
          wide: true,
        },
        {
          key: 'dob',
          label: t('pubFieldDob'),
          value: isoToDisplayDate(registration.dob),
        },
        { key: 'grade', label: t('pubFieldGrade'), value: registration.grade },
        {
          key: 'school',
          label: t('pubFieldSchool'),
          value: registration.school,
          wide: true,
        },
        {
          key: 'province',
          label: t('pubFieldProvince'),
          value: registration.province,
        },
        {
          key: 'parentName',
          label: t('pubFieldParentName'),
          value: registration.parentName,
        },
        {
          key: 'phone',
          label: t('pubFieldPhone'),
          value: registration.phoneMasked,
        },
        {
          key: 'email',
          label: t('pubFieldEmail'),
          value: registration.emailMasked,
        },
      ]
    : [];

  const lookupButton = (
    <Button
      component={Link}
      to={lookupUrl}
      endIcon={<ArrowForwardRounded />}
      variant={kind === STATUS_KIND.NOT_QUALIFIED ? 'contained' : 'outlined'}
    >
      {t(
        kind === STATUS_KIND.NOT_QUALIFIED
          ? 'regGoLookupCertificate'
          : 'regGoLookup',
      )}
    </Button>
  );

  return (
    <>
      <h2 className="reg-heading" ref={headingRef} tabIndex={-1}>
        {t(HEADING[kind] || HEADING[STATUS_KIND.UNAVAILABLE])}
      </h2>
      {sbd && (
        <p className="reg-sbd-chip">
          <span>{t('pubSbd1Short')}</span>
          <strong translate="no">{sbd}</strong>
          {fullName && <span className="reg-sbd-chip-name">{fullName}</span>}
        </p>
      )}

      {kind === STATUS_KIND.SUBMITTED && (
        <>
          <PublicNotice
            tone="success"
            role="status"
            className="reg-notice"
            title={t('regDoneTitle')}
          >
            <p>{t('regDoneText')}</p>
          </PublicNotice>
          <h3 className="reg-subheading">{t('regDoneNextHeading')}</h3>
          <ol className="reg-next">
            {NEXT_STEPS.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ol>
        </>
      )}

      {kind === STATUS_KIND.ALREADY_PENDING && (
        <>
          <PublicNotice
            tone="info"
            icon={HourglassTopRounded}
            className="reg-notice"
            title={t('pubRegPendingTitle')}
          >
            <p>{t('pubRegPendingText')}</p>
            {registration && registration.updatedAt && (
              <p>
                {t('regSubmittedAt', {
                  time: isoToDisplayDateTime(registration.updatedAt),
                })}
              </p>
            )}
          </PublicNotice>
          {registration && (
            <>
              <h3 className="reg-subheading">{t('regSubmittedHeading')}</h3>
              <div className="reg-summary">
                <PublicInfoList items={submittedItems} />
              </div>
            </>
          )}
        </>
      )}

      {kind === STATUS_KIND.ALREADY_APPROVED && (
        <>
          <p className="reg-text">{t('regApprovedText')}</p>
          {registration && registration.sbd2 ? (
            <PublicSbdTicket
              sbd2={registration.sbd2}
              fullName={fullName}
              sbd={sbd}
            />
          ) : (
            <PublicNotice tone="info" className="reg-notice">
              <p>{t('regApprovedNoSbd')}</p>
            </PublicNotice>
          )}
        </>
      )}

      {kind === STATUS_KIND.NOT_QUALIFIED && (
        <PublicNotice
          tone="neutral"
          icon={FavoriteBorderRounded}
          className="reg-notice"
          title={t('regNotQualifiedTitle')}
        >
          <p>{t('regNotQualifiedText')}</p>
        </PublicNotice>
      )}

      {kind === STATUS_KIND.REGISTRATION_CLOSED && (
        <PublicNotice
          tone="warning"
          icon={LockClockOutlined}
          className="reg-notice"
          title={t('regClosedTitle')}
        >
          <p>{t('regClosedText')}</p>
        </PublicNotice>
      )}

      {!HEADING[kind] || kind === STATUS_KIND.UNAVAILABLE ? (
        <PublicNotice tone="neutral" className="reg-notice">
          <p>{t('regUnavailableText')}</p>
        </PublicNotice>
      ) : null}

      <div className="reg-actions reg-actions-start">
        {lookupButton}
        <button type="button" className="reg-link-button" onClick={onReset}>
          {t('regOtherSbd')}
        </button>
      </div>
    </>
  );
};

export default RegistrationStatus;
