import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, FormControlLabel, Switch } from '@mui/material';
import apis from '@src/apis';
import AdminImportDialog from '@src/new-components/AdminImportDialog';

const Round2ImportDialog = ({ open, onClose, onImported }) => {
  const { t } = useTranslation();
  const [replace, setReplace] = useState(false);

  useEffect(() => {
    if (open) setReplace(false);
  }, [open]);

  const request = (file, dryRun) =>
    apis.admin.importRound2(file, { dryRun, replace });

  const getSummary = (result) => {
    const errorCount = (result.errors || []).length;
    const kept = (result.keptBecauseRegistered || []).length;
    // `matched` gồm cả thí sinh đã được vào vòng 2 từ trước.
    const newlyQualified = Math.max(
      0,
      (result.matched || 0) - (result.alreadyQualified || 0),
    );
    return [
      { label: t('adminImportTotal'), value: result.total },
      { label: t('adminImportMatched'), value: result.matched },
      {
        label: t('adminImportNewlyQualified'),
        value: newlyQualified,
        tone: newlyQualified ? 'success' : 'neutral',
      },
      {
        label: t('adminImportAlreadyQualified'),
        value: result.alreadyQualified,
      },
      ...(replace
        ? [
            {
              label: t('adminImportToUnqualify'),
              value: result.toUnqualify,
              tone: result.toUnqualify ? 'warning' : 'neutral',
            },
            { label: t('adminImportKept'), value: kept },
          ]
        : []),
      {
        label: t('adminImportErrorCount'),
        value: errorCount,
        tone: errorCount ? 'error' : 'neutral',
      },
    ];
  };

  const renderExtra = (result) => {
    const kept = result.keptBecauseRegistered || [];
    return (
      <>
        {replace && result.toUnqualify > 0 && (
          <Alert severity="warning" className="import-alert">
            {t('adminImportUnqualifyWarning', { total: result.toUnqualify })}
          </Alert>
        )}
        {kept.length > 0 && (
          <>
            <p className="import-note">
              {t('adminImportKeptNote', { total: kept.length })}
            </p>
            <div className="import-kept">
              {kept.map((sbd) => (
                <span key={sbd}>{sbd}</span>
              ))}
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <AdminImportDialog
      open={open}
      title={t('adminImportRound2Title')}
      confirmLabel={t('adminImportRound2Confirm')}
      confirmNote={t(
        replace ? 'adminImportRound2ReadyReplace' : 'adminImportRound2Ready',
      )}
      successText={t('adminImportRound2Done')}
      request={request}
      getSummary={getSummary}
      renderExtra={renderExtra}
      onImported={onImported}
      onClose={onClose}
      guide={
        <div className="import-guide">
          <p>{t('adminImportRound2Guide')}</p>
          <div className="import-headers">
            <span className="import-header-required">SBD</span>
          </div>
          <ul>
            <li>{t('adminImportRound2Rule1')}</li>
            <li>{t('adminImportRound2Rule2')}</li>
          </ul>
        </div>
      }
      options={
        <div className="import-option">
          <FormControlLabel
            control={
              <Switch
                color="secondary"
                checked={replace}
                onChange={(event) => setReplace(event.target.checked)}
              />
            }
            label={t('adminImportReplaceLabel')}
          />
          <p className="import-option-description">
            {t(
              replace
                ? 'adminImportReplaceOnDescription'
                : 'adminImportReplaceOffDescription',
            )}
          </p>
        </div>
      }
    />
  );
};

export default Round2ImportDialog;
