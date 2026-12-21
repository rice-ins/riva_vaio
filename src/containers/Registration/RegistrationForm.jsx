import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TextField } from '@mui/material';
import { ArrowForwardRounded } from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicNotice from '@src/new-components/PublicNotice';
import { REGISTRATION_MAX_LENGTH } from '@src/services/guest';

const FIELDS = [
  {
    name: 'fullName',
    label: 'pubFieldFullName',
    required: true,
    autoComplete: 'name',
    wide: true,
  },
  {
    name: 'dob',
    label: 'pubFieldDob',
    required: true,
    helper: 'regDobHelper',
    placeholder: 'regDobPlaceholder',
    inputMode: 'numeric',
    autoComplete: 'bday',
  },
  { name: 'grade', label: 'pubFieldGrade', required: true },
  {
    name: 'school',
    label: 'pubFieldSchool',
    required: true,
    autoComplete: 'organization',
    wide: true,
  },
  { name: 'province', label: 'pubFieldProvince', required: true },
  { name: 'parentName', label: 'pubFieldParentName', required: true },
];

const CONTACT_FIELDS = [
  {
    name: 'phone',
    label: 'pubFieldPhone',
    masked: 'phoneMasked',
    helperKeep: 'regPhoneKeepHelper',
    helperEmpty: 'regPhoneEmptyHelper',
    placeholder: 'regPhonePlaceholder',
    type: 'tel',
    inputMode: 'tel',
    autoComplete: 'tel',
  },
  {
    name: 'email',
    label: 'pubFieldEmail',
    masked: 'emailMasked',
    helperKeep: 'regEmailKeepHelper',
    helperEmpty: 'regEmailEmptyHelper',
    placeholder: 'regEmailPlaceholder',
    type: 'email',
    inputMode: 'email',
    autoComplete: 'email',
  },
];

const RegistrationForm = ({
  headingRef,
  sbd,
  candidate,
  rejected,
  rejectReason,
  values,
  errors,
  otherErrors,
  onChange,
  onBlur,
  onSubmit,
  onReset,
}) => {
  const { t } = useTranslation();
  const inputRefs = useRef({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const firstInvalid = onSubmit();
    if (firstInvalid && inputRefs.current[firstInvalid])
      inputRefs.current[firstInvalid].focus();
  };

  const renderField = (field, helperText) => (
    <div
      key={field.name}
      className={`reg-field ${field.wide ? 'reg-field-wide' : ''}`}
    >
      <TextField
        id={`reg-${field.name}`}
        name={field.name}
        label={t(field.label)}
        type={field.type || 'text'}
        value={values[field.name]}
        onChange={(event) => onChange(field.name, event.target.value)}
        onBlur={() => onBlur(field.name)}
        required={field.required}
        error={Boolean(errors[field.name])}
        helperText={errors[field.name] || helperText || ' '}
        placeholder={field.placeholder ? t(field.placeholder) : undefined}
        color="secondary"
        fullWidth
        InputLabelProps={{ shrink: true }}
        inputRef={(node) => {
          inputRefs.current[field.name] = node;
        }}
        inputProps={{
          maxLength: REGISTRATION_MAX_LENGTH[field.name],
          inputMode: field.inputMode,
          autoComplete: field.autoComplete || 'off',
        }}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="reg-form-head">
        <div>
          <h2 className="reg-heading" ref={headingRef} tabIndex={-1}>
            {t('regFormHeading')}
          </h2>
          <p className="reg-sbd-chip">
            <span>{t('pubSbd1Short')}</span>
            <strong translate="no">{sbd}</strong>
          </p>
        </div>
        <button type="button" className="reg-link-button" onClick={onReset}>
          {t('regChangeSbd')}
        </button>
      </div>

      <p className="reg-text">{t('regFormText')}</p>

      {rejected && (
        <PublicNotice
          tone="error"
          className="reg-notice"
          title={t('pubRegRejectedTitle')}
        >
          <p>
            <strong>{t('pubRejectReasonLabel')}</strong>{' '}
            {rejectReason || t('pubRejectReasonEmpty')}
          </p>
          <p>{t('regRejectedFormText')}</p>
        </PublicNotice>
      )}

      {otherErrors.length > 0 && (
        <PublicNotice
          tone="error"
          role="alert"
          className="reg-notice"
          title={t('regServerErrorsTitle')}
        >
          {otherErrors.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </PublicNotice>
      )}

      <p className="reg-required-note">{t('regRequiredNote')}</p>

      <fieldset className="reg-fieldset">
        <legend className="reg-legend">{t('regGroupCandidate')}</legend>
        <div className="reg-grid">
          {FIELDS.map((field) =>
            renderField(field, field.helper ? t(field.helper) : ''),
          )}
        </div>
      </fieldset>

      <fieldset className="reg-fieldset">
        <legend className="reg-legend">{t('regGroupContact')}</legend>
        <p className="reg-fieldset-text">{t('regContactText')}</p>
        <div className="reg-grid">
          {CONTACT_FIELDS.map((field) => {
            const masked = candidate[field.masked];
            return renderField(
              field,
              masked
                ? t(field.helperKeep, { value: masked })
                : t(field.helperEmpty),
            );
          })}
        </div>
      </fieldset>

      <div className="reg-actions">
        <Button type="submit" endIcon={<ArrowForwardRounded />}>
          {t('regFormSubmit')}
        </Button>
      </div>
    </form>
  );
};

export default RegistrationForm;
