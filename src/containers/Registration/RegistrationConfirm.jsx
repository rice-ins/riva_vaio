import React from 'react';
import { useTranslation } from 'react-i18next';
import { CircularProgress } from '@mui/material';
import { ArrowBackRounded, SendRounded } from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicInfoList from '@src/new-components/PublicInfoList';
import PublicNotice from '@src/new-components/PublicNotice';
import { getNewContactValue } from '@src/services/guest';
import { displayDateToIso } from '@src/utils/date';

const TEXT_FIELDS = [
  { name: 'fullName', label: 'pubFieldFullName', wide: true },
  { name: 'dob', label: 'pubFieldDob' },
  { name: 'grade', label: 'pubFieldGrade' },
  { name: 'school', label: 'pubFieldSchool', wide: true },
  { name: 'province', label: 'pubFieldProvince' },
  { name: 'parentName', label: 'pubFieldParentName' },
];

const CONTACT_FIELDS = [
  { name: 'phone', label: 'pubFieldPhone', masked: 'phoneMasked' },
  { name: 'email', label: 'pubFieldEmail', masked: 'emailMasked' },
];

const normalize = (value) => String(value || '').trim();

const RegistrationConfirm = ({
  headingRef,
  sbd,
  candidate,
  values,
  submitting,
  errorNotice,
  onBack,
  onConfirm,
}) => {
  const { t } = useTranslation();

  // So với hồ sơ vòng sơ khảo để thí sinh thấy rõ mình đã sửa gì.
  const isChanged = (name) => {
    if (name === 'dob')
      return (
        displayDateToIso(values.dob) !== normalize(candidate.dob).slice(0, 10)
      );
    return normalize(values[name]) !== normalize(candidate[name]);
  };

  const items = [
    ...TEXT_FIELDS.map((field) => ({
      key: field.name,
      label: t(field.label),
      value: normalize(values[field.name]),
      wide: field.wide,
      badge: isChanged(field.name) ? t('regBadgeEdited') : '',
    })),
    ...CONTACT_FIELDS.map((field) => {
      // Trống hoặc vẫn là bản che: giữ giá trị gốc (như payload gửi đi).
      const next = getNewContactValue(field.name, values[field.name]);
      const masked = candidate[field.masked];
      if (next)
        return {
          key: field.name,
          label: t(field.label),
          value: next,
          badge: t('regBadgeNew'),
        };
      return {
        key: field.name,
        label: t(field.label),
        value: masked ? t('regKeepValue', { value: masked }) : t('regNoValue'),
      };
    }),
  ];

  return (
    <>
      <h2 className="reg-heading" ref={headingRef} tabIndex={-1}>
        {t('regConfirmHeading')}
      </h2>
      <p className="reg-sbd-chip">
        <span>{t('pubSbd1Short')}</span>
        <strong translate="no">{sbd}</strong>
      </p>
      <p className="reg-text">{t('regConfirmText')}</p>

      <div className="reg-summary">
        <PublicInfoList items={items} />
      </div>

      <PublicNotice tone="info" className="reg-notice">
        <p>{t('regConfirmNote')}</p>
      </PublicNotice>

      {errorNotice}

      <div className="reg-actions reg-actions-split">
        <Button
          variant="outlined"
          onClick={onBack}
          disabled={submitting}
          startIcon={<ArrowBackRounded />}
        >
          {t('regConfirmBack')}
        </Button>
        <Button
          onClick={onConfirm}
          aria-busy={submitting}
          endIcon={
            submitting ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <SendRounded />
            )
          }
        >
          {submitting ? t('regConfirmSubmitting') : t('regConfirmSubmit')}
        </Button>
      </div>
    </>
  );
};

export default RegistrationConfirm;
