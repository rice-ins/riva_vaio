import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CircularProgress, TextField } from '@mui/material';
import { SendRounded } from '@mui/icons-material';
import apis from '@src/apis';
import Button from '@src/new-components/Button';
import PublicNotice from '@src/new-components/PublicNotice';
import {
  EDIT_FIELDS,
  EDIT_MAX_LENGTH,
  EDIT_REQUEST_STATUS,
  GUEST_ERROR,
  buildEditValues,
  getEditChanges,
  parseApiError,
  validateEdit,
  validateEditField,
} from '@src/services/guest';
import { maskDateInput } from '@src/utils/date';

const FIELDS = [
  {
    name: 'fullName',
    label: 'pubFieldFullName',
    autoComplete: 'name',
    wide: true,
  },
  {
    name: 'dob',
    label: 'pubFieldDob',
    helper: 'editDobHelper',
    placeholder: 'editDobPlaceholder',
    inputMode: 'numeric',
    autoComplete: 'bday',
  },
  { name: 'grade', label: 'pubFieldGrade' },
  {
    name: 'school',
    label: 'pubFieldSchool',
    autoComplete: 'organization',
    wide: true,
  },
  { name: 'province', label: 'pubFieldProvince' },
  { name: 'parentName', label: 'pubFieldParentName' },
];

const CONTACT_FIELDS = [
  {
    name: 'phone',
    label: 'pubFieldPhone',
    masked: 'phoneMasked',
    helperKeep: 'editPhoneKeepHelper',
    helperEmpty: 'editPhoneEmptyHelper',
    placeholder: 'editPhonePlaceholder',
    type: 'tel',
    inputMode: 'tel',
    autoComplete: 'tel',
  },
  {
    name: 'email',
    label: 'pubFieldEmail',
    masked: 'emailMasked',
    helperKeep: 'editEmailKeepHelper',
    helperEmpty: 'editEmailEmptyHelper',
    placeholder: 'editEmailPlaceholder',
    type: 'email',
    inputMode: 'email',
    autoComplete: 'email',
  },
];

const ERROR_TEXT = {
  [GUEST_ERROR.NO_CHANGES]: 'editErrorNoChanges',
  [GUEST_ERROR.LOOKUP_CLOSED]: 'lookupClosedText',
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyText',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkText',
};

// Form điền sẵn hồ sơ hiện tại; chỉ các ô thí sinh sửa mới được gửi đi.
const EditRequestForm = ({ candidate, onCancel, onSubmitted }) => {
  const { t } = useTranslation();
  const [originals] = useState(() => buildEditValues(candidate));
  const [values, setValues] = useState(originals);
  const [errors, setErrors] = useState({});
  const [formErrors, setFormErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef({});
  const headingRef = useRef(null);
  const mounted = useRef(true);

  useEffect(() => {
    if (headingRef.current) headingRef.current.focus();
    return () => {
      mounted.current = false;
    };
  }, []);

  const errorText = (field, key) =>
    key ? t(key, { max: EDIT_MAX_LENGTH[field] }) : '';

  const showFieldErrors = (nextErrors) => {
    setErrors(nextErrors);
    const first = EDIT_FIELDS.find((field) => nextErrors[field]);
    if (first && inputRefs.current[first]) inputRefs.current[first].focus();
  };

  const handleChange = (field, rawValue) => {
    const value = field === 'dob' ? maskDateInput(rawValue) : rawValue;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handleBlur = (field) => {
    const key = validateEditField(field, values[field], originals[field]);
    setErrors((current) => ({ ...current, [field]: errorText(field, key) }));
  };

  const handleSubmitError = (error) => {
    const parsed = parseApiError(error);
    if (parsed.kind === GUEST_ERROR.EDIT_REQUEST_PENDING) {
      onSubmitted({ status: EDIT_REQUEST_STATUS.PENDING });
      return;
    }
    setSubmitting(false);
    if (parsed.kind === GUEST_ERROR.VALIDATION_ERROR && parsed.errors.length) {
      const fieldErrors = {};
      const rest = [];
      parsed.errors.forEach(({ field, message }) => {
        if (EDIT_FIELDS.includes(field)) fieldErrors[field] = message;
        else if (message) rest.push(message);
      });
      setFormErrors(rest);
      showFieldErrors(fieldErrors);
      return;
    }
    setFormErrors([t(ERROR_TEXT[parsed.kind] || 'pubErrorUnknownText')]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setFormErrors([]);
    const keys = validateEdit(values, originals);
    if (Object.keys(keys).length) {
      showFieldErrors(
        Object.keys(keys).reduce(
          (acc, field) => ({ ...acc, [field]: errorText(field, keys[field]) }),
          {},
        ),
      );
      return;
    }
    const changes = getEditChanges(values, originals);
    if (!Object.keys(changes).length) {
      setFormErrors([t('editErrorNoChanges')]);
      return;
    }
    setSubmitting(true);
    try {
      const { result } = await apis.guest.submitEditRequest({
        sbd: candidate.sbd,
        ...changes,
      });
      if (mounted.current) onSubmitted(result);
    } catch (error) {
      if (mounted.current) handleSubmitError(error);
    }
  };

  const renderField = (field, helperText) => (
    <div
      key={field.name}
      className={`edit-field ${field.wide ? 'edit-field-wide' : ''}`}
    >
      <TextField
        id={`edit-${field.name}`}
        name={field.name}
        label={t(field.label)}
        type={field.type || 'text'}
        value={values[field.name]}
        onChange={(event) => handleChange(field.name, event.target.value)}
        onBlur={() => handleBlur(field.name)}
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
          maxLength: EDIT_MAX_LENGTH[field.name],
          inputMode: field.inputMode,
          autoComplete: field.autoComplete || 'off',
        }}
      />
    </div>
  );

  return (
    <form
      className="edit-form"
      onSubmit={handleSubmit}
      aria-labelledby="edit-form-heading"
      noValidate
    >
      <h3
        id="edit-form-heading"
        className="edit-heading"
        ref={headingRef}
        tabIndex={-1}
      >
        {t('editRequestTitle')}
      </h3>
      <p className="edit-text">{t('editFormText')}</p>

      <fieldset className="edit-fieldset">
        <legend className="edit-legend">{t('editGroupCandidate')}</legend>
        <div className="edit-grid">
          {FIELDS.map((field) =>
            renderField(field, field.helper ? t(field.helper) : ''),
          )}
        </div>
      </fieldset>

      <fieldset className="edit-fieldset">
        <legend className="edit-legend">{t('editGroupContact')}</legend>
        <p className="edit-fieldset-text">{t('editContactText')}</p>
        <div className="edit-grid">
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

      {formErrors.length > 0 && (
        <PublicNotice
          tone="error"
          role="alert"
          className="edit-notice"
          title={t('editErrorTitle')}
        >
          {formErrors.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </PublicNotice>
      )}

      <div className="edit-actions">
        <Button variant="outlined" onClick={onCancel} disabled={submitting}>
          {t('editCancel')}
        </Button>
        <Button
          type="submit"
          aria-busy={submitting}
          endIcon={
            submitting ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <SendRounded />
            )
          }
        >
          {submitting ? t('editSubmitting') : t('editSubmit')}
        </Button>
      </div>
    </form>
  );
};

export default EditRequestForm;
