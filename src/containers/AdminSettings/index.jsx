import React, { useCallback, useEffect, useState } from 'react';
import { Prompt } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  InputAdornment,
  Skeleton,
  Switch,
  TextField,
} from '@mui/material';
import { LockOutlined as LockIcon } from '@mui/icons-material';
import apis from '@src/apis';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import AdminPageHeader from '@src/new-components/AdminPageHeader';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import useAdminNotify from '@src/hooks/useAdminNotify';
import { getApiError } from '@src/utils/apiError';
import HandbookCard from './HandbookCard';
import { StyledAdminSettings } from './index.style';

const PREFIX_PATTERN = /^[A-Z0-9]{1,6}$/;
const PREFIX_MAX_LENGTH = 6;
// Chỉ để minh họa định dạng; 6 chữ số thật do server sinh khi cấp SBD.
const EXAMPLE_DIGITS = '483926';

const SWITCHES = [
  'lookupOpen',
  'round1ResultPublished',
  'certificateDownloadOpen',
];

const toForm = (settings) =>
  SWITCHES.reduce((acc, name) => ({ ...acc, [name]: !!settings[name] }), {
    sbdPrefix: settings.sbdPrefix || '',
  });

const normalizePrefix = (value) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, PREFIX_MAX_LENGTH);

const AdminSettings = () => {
  const { t } = useTranslation();
  const { getErrorText, notify } = useAdminNotify();
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [confirming, setConfirming] = useState(false);

  const apply = (next) => {
    setSettings(next);
    setForm(toForm(next));
  };

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const { result } = await apis.admin.getSettings();
      apply(result);
    } catch (requestError) {
      setLoadError(getErrorText(requestError, 'adminLoadFailed'));
    }
    setLoading(false);
  }, [getErrorText]);

  useEffect(() => {
    load();
  }, [load]);

  const saved = settings ? toForm(settings) : null;
  const changes =
    form && saved
      ? Object.keys(form).reduce(
          (acc, name) =>
            form[name] === saved[name] ? acc : { ...acc, [name]: form[name] },
          {},
        )
      : {};
  const dirty = Object.keys(changes).length > 0;

  // Cảnh báo khi đóng / tải lại tab mà còn thay đổi chưa lưu.
  useEffect(() => {
    if (!dirty) return undefined;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      // eslint-disable-next-line no-param-reassign
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [dirty]);

  const locked = !!(settings && settings.sbdPrefixLocked);
  const prefixChanged = 'sbdPrefix' in changes;
  const prefixInvalid = prefixChanged && !PREFIX_PATTERN.test(form.sbdPrefix);
  // Đổi mã khi đã cấp SBD thì server thay mọi SBD vòng 2: phải hỏi lại.
  const issued = !!(settings && settings.sbd2Issued);

  const handleSave = async () => {
    setSaving(true);
    setSaveError('');
    try {
      const { result } = await apis.admin.updateSettings(changes);
      // Server trả cả `handbook`; giữ nguyên nếu thiếu.
      apply({ ...settings, ...result });
      notify('success', 'adminSettingsSaved');
    } catch (requestError) {
      setSaveError(getErrorText(requestError, 'adminSaveFailed'));
      // Mã đã bị khóa ở phía server (vừa bật công bố): tải lại trạng thái.
      if (getApiError(requestError).errorCode === 'SBD_PREFIX_LOCKED') {
        try {
          const { result } = await apis.admin.getSettings();
          setSettings(result);
          setForm({ ...form, sbdPrefix: result.sbdPrefix || '' });
        } catch (reloadError) {
          // Giữ thông báo lỗi lưu ở trên.
        }
      }
    }
    setSaving(false);
    setConfirming(false);
  };

  const handleDiscard = () => {
    setForm(saved);
    setSaveError('');
  };

  const handleHandbookChange = (next) =>
    setSettings({ ...settings, handbook: next.handbook || null });

  if (!form) {
    return (
      <StyledAdminSettings>
        <AdminPageHeader
          title={t('adminSettingsTitle')}
          description={t('adminSettingsDescription')}
        />
        {loading ? (
          <AdminCard aria-busy="true">
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="70%" />
          </AdminCard>
        ) : (
          <Alert
            severity="error"
            action={
              <AdminButton variant="text" onClick={load}>
                {t('adminRetry')}
              </AdminButton>
            }
          >
            {loadError}
          </Alert>
        )}
      </StyledAdminSettings>
    );
  }

  return (
    <StyledAdminSettings>
      <AdminPageHeader
        title={t('adminSettingsTitle')}
        description={t('adminSettingsDescription')}
      />

      {/* Chuyển trang trong admin khi còn thay đổi chưa lưu thì hỏi lại. */}
      <Prompt when={dirty} message={t('adminLeaveUnsaved')} />

      <div className="settings-grid">
        <AdminCard
          title={t('adminPrefixTitle')}
          actions={
            locked && (
              <AdminStatusChip tone="neutral" icon={<LockIcon />}>
                {t('adminPrefixLockedChip')}
              </AdminStatusChip>
            )
          }
        >
          <p className="settings-text">{t('adminPrefixExplain')}</p>
          <div className="settings-prefix-row">
            <TextField
              size="small"
              label={t('adminPrefixLabel')}
              className="settings-prefix-input"
              value={form.sbdPrefix}
              disabled={saving}
              error={prefixInvalid}
              helperText={
                prefixInvalid
                  ? t('adminPrefixInvalid')
                  : t(locked ? 'adminPrefixLockedHelper' : 'adminPrefixHelper')
              }
              onChange={(event) =>
                setForm({
                  ...form,
                  sbdPrefix: normalizePrefix(event.target.value),
                })
              }
              InputLabelProps={{ shrink: true }}
              InputProps={{
                readOnly: locked,
                endAdornment: locked && (
                  <InputAdornment position="end">
                    <LockIcon fontSize="small" aria-hidden="true" />
                  </InputAdornment>
                ),
                inputProps: {
                  maxLength: PREFIX_MAX_LENGTH,
                  autoCapitalize: 'characters',
                  autoComplete: 'off',
                  spellCheck: false,
                },
              }}
            />
            <div className="settings-example">
              <span className="settings-example-label">
                {t('adminPrefixExampleLabel')}
              </span>
              <span className="settings-example-value">
                <span className="settings-example-prefix">
                  {form.sbdPrefix || t('adminPrefixExamplePlaceholder')}
                </span>
                <span className="settings-example-digits">
                  {EXAMPLE_DIGITS}
                </span>
              </span>
              <span className="settings-example-note">
                {t('adminPrefixExampleNote')}
              </span>
            </div>
          </div>
          {locked ? (
            <Alert severity="info" icon={<LockIcon fontSize="inherit" />}>
              {t('adminPrefixLockedNotice')}
            </Alert>
          ) : (
            <Alert severity="warning">
              {t(
                issued ? 'adminPrefixReissueWarning' : 'adminPrefixLockWarning',
              )}
            </Alert>
          )}
        </AdminCard>

        <AdminCard
          title={t('adminSwitchesTitle')}
          description={t('adminSwitchesDescription')}
          flush
        >
          <ul className="settings-switches">
            {SWITCHES.map((name) => {
              const changed = name in changes;
              const labelId = `settings-switch-${name}`;
              return (
                <li key={name}>
                  <div className="settings-switch-row">
                    <div className="settings-switch-text">
                      <div id={labelId} className="settings-switch-label">
                        {t(`adminSwitch_${name}`)}
                        {changed && (
                          <span className="settings-changed">
                            {t('adminUnsaved')}
                          </span>
                        )}
                      </div>
                      <div className="settings-switch-description">
                        {t(`adminSwitch_${name}_description`)}
                      </div>
                    </div>
                    <span className="settings-switch-state" aria-hidden="true">
                      {t(form[name] ? 'adminOn' : 'adminOff')}
                    </span>
                    <Switch
                      color="secondary"
                      checked={form[name]}
                      disabled={saving}
                      onChange={(event) =>
                        setForm({ ...form, [name]: event.target.checked })
                      }
                      inputProps={{ 'aria-labelledby': labelId }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </AdminCard>

        <HandbookCard
          handbook={settings.handbook}
          onChange={handleHandbookChange}
        />
      </div>

      <div
        className={`settings-savebar ${dirty ? 'settings-savebar-dirty' : ''}`}
      >
        <div className="settings-savebar-text" role="status">
          {dirty ? (
            <>
              <span className="settings-dot" aria-hidden="true" />
              {t('adminUnsavedChanges', { total: Object.keys(changes).length })}
            </>
          ) : (
            t('adminNoUnsavedChanges')
          )}
          {saveError && (
            <span className="settings-savebar-error" role="alert">
              {saveError}
            </span>
          )}
        </div>
        <div className="settings-savebar-actions">
          <AdminButton
            variant="text"
            disabled={!dirty || saving}
            onClick={handleDiscard}
          >
            {t('adminDiscardChanges')}
          </AdminButton>
          <AdminButton
            loading={saving}
            disabled={!dirty || prefixInvalid}
            onClick={
              prefixChanged && issued ? () => setConfirming(true) : handleSave
            }
          >
            {t('adminSaveSettings')}
          </AdminButton>
        </div>
      </div>

      <AdminConfirmDialog
        open={confirming}
        danger
        title={t('adminPrefixReissueTitle')}
        confirmLabel={t('adminPrefixReissueConfirm')}
        loading={saving}
        onConfirm={handleSave}
        onClose={() => setConfirming(false)}
      >
        {t('adminPrefixReissueText', {
          from: settings.sbdPrefix,
          to: form.sbdPrefix,
        })}
      </AdminConfirmDialog>
    </StyledAdminSettings>
  );
};

export default AdminSettings;
