import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Alert, Skeleton } from '@mui/material';
import {
  ArrowForwardRounded as ArrowIcon,
  ErrorOutlineRounded as AttentionIcon,
  RadioButtonUncheckedRounded as TodoIcon,
  RefreshRounded as RefreshIcon,
  TaskAltRounded as DoneIcon,
} from '@mui/icons-material';
import apis from '@src/apis';
import ROUTE from '@src/constants/route';
import AdminButton from '@src/new-components/AdminButton';
import AdminCard from '@src/new-components/AdminCard';
import AdminPageHeader from '@src/new-components/AdminPageHeader';
import useAdminNotify from '@src/hooks/useAdminNotify';
import { buildChecklist, CHECK_STATE } from './checklist';
import { StyledDashboard } from './index.style';

const STATE_ICON = {
  [CHECK_STATE.DONE]: DoneIcon,
  [CHECK_STATE.TODO]: TodoIcon,
  [CHECK_STATE.ATTENTION]: AttentionIcon,
};

const formatNumber = (value) =>
  typeof value === 'number' ? value.toLocaleString('vi-VN') : '—';

const Dashboard = () => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const [stats, setStats] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsResponse, settingsResponse] = await Promise.all([
        apis.admin.getStats(),
        apis.admin.getSettings(),
      ]);
      setStats(statsResponse.result);
      setSettings(settingsResponse.result);
    } catch (requestError) {
      setError(getErrorText(requestError, 'adminLoadFailed'));
    }
    setLoading(false);
  }, [getErrorText]);

  useEffect(() => {
    load();
  }, [load]);

  const registrations = (stats && stats.registrations) || {};
  const tiles = [
    {
      key: 'candidates',
      label: t('adminStatCandidates'),
      value: stats && stats.candidates,
      to: ROUTE.ADMIN_CANDIDATES,
    },
    {
      key: 'round2Qualified',
      label: t('adminStatRound2Qualified'),
      value: stats && stats.round2Qualified,
      to: `${ROUTE.ADMIN_CANDIDATES}?round2Qualified=true`,
    },
    {
      key: 'certificates',
      label: t('adminStatCertificates'),
      value: stats && stats.certificates,
      to: `${ROUTE.ADMIN_CERTIFICATES}?hasCertificate=true`,
    },
    {
      key: 'pending',
      label: t('adminStatPending'),
      value: registrations.pending,
      to: `${ROUTE.ADMIN_REGISTRATIONS}?status=pending`,
      highlight: registrations.pending > 0,
    },
    {
      key: 'approved',
      label: t('adminStatApproved'),
      value: registrations.approved,
      to: `${ROUTE.ADMIN_REGISTRATIONS}?status=approved`,
    },
    {
      key: 'rejected',
      label: t('adminStatRejected'),
      value: registrations.rejected,
      to: `${ROUTE.ADMIN_REGISTRATIONS}?status=rejected`,
    },
  ];

  const checklist = stats && settings ? buildChecklist(stats, settings) : [];
  const openCount = checklist.filter(
    (item) => item.state !== CHECK_STATE.DONE,
  ).length;

  return (
    <StyledDashboard>
      <AdminPageHeader
        title={t('dashboard')}
        description={t('adminDashboardDescription')}
        actions={
          <AdminButton
            variant="outlined"
            startIcon={<RefreshIcon />}
            loading={loading && !!stats}
            disabled={loading}
            onClick={load}
          >
            {t('adminRefresh')}
          </AdminButton>
        }
      />

      {error && (
        <Alert
          severity="error"
          className="dashboard-alert"
          action={
            <AdminButton variant="text" onClick={load} disabled={loading}>
              {t('adminRetry')}
            </AdminButton>
          }
        >
          {error}
        </Alert>
      )}

      <ul className="dashboard-tiles" aria-busy={loading}>
        {tiles.map(({ key, label, value, to, highlight }) => (
          <li key={key}>
            <Link
              to={to}
              className={`dashboard-tile ${
                highlight ? 'dashboard-tile-highlight' : ''
              }`}
            >
              <span className="dashboard-tile-label">{label}</span>
              <span className="dashboard-tile-value">
                {loading && !stats ? (
                  <Skeleton variant="text" width={72} />
                ) : (
                  formatNumber(value)
                )}
              </span>
              <span className="dashboard-tile-link">
                {t('adminViewList')}
                <ArrowIcon aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <AdminCard
        title={t('adminChecklistTitle')}
        description={
          checklist.length > 0 &&
          (openCount > 0
            ? t('adminChecklistOpen', { total: openCount })
            : t('adminChecklistAllDone'))
        }
        flush
      >
        {loading && !stats && (
          <div className="dashboard-checklist-loading">
            <Skeleton variant="text" />
            <Skeleton variant="text" />
            <Skeleton variant="text" />
          </div>
        )}
        {!loading && !stats && (
          <p className="dashboard-checklist-empty">
            {t('adminChecklistUnavailable')}
          </p>
        )}
        {checklist.length > 0 && (
          <ol className="dashboard-checklist">
            {checklist.map(({ key, state, values, to }) => {
              const Icon = STATE_ICON[state];
              return (
                <li
                  key={key}
                  className={`dashboard-check dashboard-check-${state}`}
                >
                  <Icon className="dashboard-check-icon" aria-hidden="true" />
                  <div className="dashboard-check-text">
                    <div className="dashboard-check-title">
                      {t(`adminCheck_${key}_title`, values)}
                      <span className="dashboard-check-state">
                        {t(`adminCheckState_${state}`)}
                      </span>
                    </div>
                    <div className="dashboard-check-description">
                      {t(`adminCheck_${key}_${state}`, values)}
                    </div>
                  </div>
                  <AdminButton
                    component={Link}
                    to={to}
                    variant={state === CHECK_STATE.DONE ? 'text' : 'outlined'}
                    className="dashboard-check-action"
                  >
                    {t(`adminCheck_${key}_action`)}
                  </AdminButton>
                </li>
              );
            })}
          </ol>
        )}
      </AdminCard>
    </StyledDashboard>
  );
};

export default Dashboard;
