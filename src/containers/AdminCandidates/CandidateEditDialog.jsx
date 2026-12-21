import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Switch,
  TextField,
} from '@mui/material';
import apis from '@src/apis';
import AdminButton from '@src/new-components/AdminButton';
import useAdminNotify from '@src/hooks/useAdminNotify';
import { getApiError } from '@src/utils/apiError';
import { formatDate, parseDisplayDate } from '@src/utils/adminDate';
import { StyledCandidateEditDialog } from './index.style';

// maxLength theo giới hạn của API (PATCH /admin/candidates/:id).
const TEXT_FIELDS = [
  { name: 'sbd', label: 'adminFieldSbd', required: true, maxLength: 50 },
  { name: 'region', label: 'adminFieldRegion', maxLength: 100 },
  {
    name: 'fullName',
    label: 'adminFieldFullName',
    required: true,
    full: true,
    maxLength: 100,
  },
  { name: 'dob', label: 'adminFieldDob', maxLength: 10 },
  { name: 'grade', label: 'adminFieldGrade', maxLength: 20 },
  { name: 'school', label: 'adminFieldSchool', full: true, maxLength: 200 },
  { name: 'province', label: 'adminFieldProvince', maxLength: 100 },
  { name: 'parentName', label: 'adminFieldParentName', maxLength: 100 },
  { name: 'phone', label: 'adminFieldPhone', type: 'tel', maxLength: 30 },
  { name: 'email', label: 'adminFieldEmail', type: 'email', maxLength: 100 },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// SBD được server chuẩn hóa như vậy (bỏ khoảng trắng, viết hoa).
const normalizeSbd = (value) => value.replace(/\s+/g, '').toUpperCase();

const toText = (value) =>
  value === null || value === undefined ? '' : String(value);

const toForm = (candidate) =>
  TEXT_FIELDS.reduce(
    (acc, { name }) => ({
      ...acc,
      [name]:
        name === 'dob' ? formatDate(candidate.dob) : toText(candidate[name]),
    }),
    { round2Qualified: !!candidate.round2Qualified },
  );

// Sửa thông tin một thí sinh (PATCH). Chỉ gửi các trường đã đổi.
// SBD vòng 1 sửa được khi thí sinh chưa có đăng ký vòng 2 (server trả 409
// CANDIDATE_HAS_REGISTRATION nếu đã có, SBD_EXISTS nếu trùng thí sinh khác).
const CandidateEditDialog = ({ candidate, onClose, onSaved }) => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const [form, setForm] = useState(null);
  const [initial, setInitial] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (candidate) {
      const next = toForm(candidate);
      setForm(next);
      setInitial(next);
      setFieldErrors({});
      setError('');
      setSaving(false);
    }
  }, [candidate]);

  if (!candidate || !form) return null;

  const sbdLocked = !!candidate.registration;

  const handleClose = () => {
    if (!saving) onClose();
  };

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    setForm({ ...form, [name]: name === 'sbd' ? normalizeSbd(value) : value });
    if (fieldErrors[name]) setFieldErrors({ ...fieldErrors, [name]: '' });
  };

  const validate = () => {
    const errors = {};
    if (!form.sbd.trim()) errors.sbd = t('adminValidationRequired');
    if (!form.fullName.trim()) errors.fullName = t('adminValidationRequired');
    if (form.dob.trim() && !parseDisplayDate(form.dob))
      errors.dob = t('adminValidationDate');
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim()))
      errors.email = t('adminValidationEmail');
    return errors;
  };

  const buildPayload = () => {
    const payload = {};
    TEXT_FIELDS.forEach(({ name }) => {
      const value = form[name].trim();
      if (value === initial[name].trim()) return;
      // Xóa trắng ngày sinh: API nhận '' (không nhận null).
      if (name === 'dob') payload.dob = value ? parseDisplayDate(value) : '';
      else payload[name] = value;
    });
    if (form.round2Qualified !== initial.round2Qualified)
      payload.round2Qualified = form.round2Qualified;
    return payload;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const payload = buildPayload();
    if (!Object.keys(payload).length) {
      onClose();
      return;
    }

    setSaving(true);
    setError('');
    try {
      const { result } = await apis.admin.updateCandidate(
        candidate.id,
        payload,
      );
      onSaved(result);
    } catch (requestError) {
      const { errorCode } = getApiError(requestError);
      // VALIDATION_ERROR kèm errors: [{ field, message }] → gắn vào từng ô.
      const { data } = requestError.response || {};
      const serverErrors = (data && data.errors) || [];
      if (Array.isArray(serverErrors) && serverErrors.length) {
        setFieldErrors(
          serverErrors.reduce(
            (acc, item) => ({ ...acc, [item.field]: item.message }),
            {},
          ),
        );
      } else if (errorCode === 'SBD_EXISTS') {
        setFieldErrors({ sbd: t('adminSbdExists') });
      } else if (errorCode === 'CANDIDATE_HAS_REGISTRATION') {
        setFieldErrors({ sbd: t('adminSbdLockedByRegistration') });
      }
      setError(getErrorText(requestError, 'adminSaveFailed'));
      setSaving(false);
    }
  };

  const fieldHelper = (name) => {
    if (fieldErrors[name]) return fieldErrors[name];
    if (name === 'dob') return t('adminDateHelper');
    if (name === 'sbd')
      return t(
        sbdLocked ? 'adminSbdLockedByRegistration' : 'adminSbdEditHelper',
      );
    return '';
  };

  const dirty = Object.keys(buildPayload()).length > 0;

  return (
    <StyledCandidateEditDialog
      open
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="candidate-edit-title"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="candidate-edit-title">
          {t('adminEditCandidateTitle')}
        </DialogTitle>
        <DialogContent>
          <p className="edit-sbd">
            {t('adminFieldSbd')}: <strong>{candidate.sbd}</strong>
          </p>
          <div className="edit-grid">
            {TEXT_FIELDS.map(
              ({ name, label, required, full, type, maxLength }) => (
                <TextField
                  key={name}
                  size="small"
                  type={type || 'text'}
                  className={full ? 'edit-full' : ''}
                  label={t(label)}
                  value={form[name]}
                  required={required}
                  disabled={saving || (name === 'sbd' && sbdLocked)}
                  placeholder={name === 'dob' ? t('adminDatePlaceholder') : ''}
                  error={!!fieldErrors[name]}
                  helperText={fieldHelper(name)}
                  onChange={handleChange(name)}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ maxLength }}
                />
              ),
            )}
            <div className="edit-switch">
              <FormControlLabel
                control={
                  <Switch
                    color="secondary"
                    checked={form.round2Qualified}
                    disabled={saving}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        round2Qualified: event.target.checked,
                      })
                    }
                  />
                }
                label={t('adminEditRound2Label')}
              />
              <p className="edit-switch-description">
                {t('adminEditRound2Description')}
              </p>
            </div>
          </div>
          {error && (
            <Alert severity="error" className="dialog-alert">
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <AdminButton variant="text" onClick={handleClose} disabled={saving}>
            {t('adminCancel')}
          </AdminButton>
          <AdminButton type="submit" loading={saving} disabled={!dirty}>
            {t('adminSaveChanges')}
          </AdminButton>
        </DialogActions>
      </form>
    </StyledCandidateEditDialog>
  );
};

export default CandidateEditDialog;
