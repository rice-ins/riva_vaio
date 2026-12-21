import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Drawer, IconButton } from '@mui/material';
import { CloseRounded as CloseIcon } from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import { formatDate, formatDateTime } from '@src/utils/adminDate';
import { COMPARE_FIELDS, STATUS, STATUS_TONE, getSubmittedAt } from './helpers';
import { StyledRegistrationDetail } from './index.style';

const show = (value, isDate) => {
  if (value === null || value === undefined || value === '') return '';
  return isDate ? formatDate(value) : String(value);
};

// So sánh thông tin gốc (danh sách vòng 1) với thông tin thí sinh gửi khi
// đăng ký, từng trường một; trường bị sửa được tô nền và gắn nhãn "Đã sửa".
const RegistrationDetailDrawer = ({
  registration,
  onClose,
  onApprove,
  onReject,
}) => {
  const { t } = useTranslation();
  const open = !!registration;
  // Giữ nội dung lần mở gần nhất trong lúc ngăn kéo trượt ra để không bị trống.
  const lastRef = useRef(null);
  if (registration) lastRef.current = registration;
  const data = registration || lastRef.current || {};
  const original = data.original || {};
  const changedFields = data.changedFields || [];

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <StyledRegistrationDetail
        role="dialog"
        aria-labelledby="registration-detail-title"
      >
        <header className="detail-header">
          <div className="detail-heading">
            <h2 id="registration-detail-title" className="detail-title">
              {data.fullName}
            </h2>
            <div className="detail-meta">
              <span>
                {t('adminFieldSbd')}: <strong>{data.sbd}</strong>
              </span>
              {data.status && (
                <AdminStatusChip tone={STATUS_TONE[data.status]}>
                  {t(`adminStatus_${data.status}`)}
                </AdminStatusChip>
              )}
            </div>
          </div>
          <IconButton onClick={onClose} aria-label={t('adminClose')}>
            <CloseIcon />
          </IconButton>
        </header>

        <div className="detail-body">
          {data.id && (
            <dl className="detail-facts">
              <div>
                <dt>{t('adminColSubmittedAt')}</dt>
                <dd>{formatDateTime(getSubmittedAt(data)) || '—'}</dd>
              </div>
              {data.status === STATUS.APPROVED && (
                <>
                  <div>
                    <dt>{t('adminFieldSbd2')}</dt>
                    <dd className="detail-sbd2">{data.sbd2 || '—'}</dd>
                  </div>
                  <div>
                    <dt>{t('adminApprovedAt')}</dt>
                    <dd>{formatDateTime(data.approvedAt) || '—'}</dd>
                  </div>
                  {typeof data.approvedBy === 'string' && data.approvedBy && (
                    <div>
                      <dt>{t('adminApprovedBy')}</dt>
                      <dd>{data.approvedBy}</dd>
                    </div>
                  )}
                </>
              )}
            </dl>
          )}

          {data.status === STATUS.REJECTED && (
            <Alert severity="error" className="detail-alert">
              <strong>{t('adminRejectReasonLabel')}:</strong>{' '}
              {data.rejectReason || '—'}
            </Alert>
          )}

          <h3 className="detail-section-title">{t('adminCompareTitle')}</h3>
          <p className="detail-section-description">
            {changedFields.length > 0
              ? t('adminCompareChanged', { total: changedFields.length })
              : t('adminCompareUnchanged')}
          </p>

          <div className="detail-compare">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t('adminCompareField')}</th>
                  <th scope="col">{t('adminCompareOriginal')}</th>
                  <th scope="col">{t('adminCompareSubmitted')}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_FIELDS.map(({ name, label, date }) => {
                  const changed = changedFields.includes(name);
                  const before = show(original[name], date);
                  const after = show(data[name], date);
                  return (
                    <tr key={name} className={changed ? 'compare-changed' : ''}>
                      <th scope="row">
                        {t(label)}
                        {changed && (
                          <span className="compare-flag">
                            {t('adminCompareFlag')}
                          </span>
                        )}
                      </th>
                      <td className={changed ? 'compare-before' : ''}>
                        {before || '—'}
                      </td>
                      <td className={changed ? 'compare-after' : ''}>
                        {after || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {open && data.status === STATUS.PENDING && (
          <footer className="detail-footer">
            <AdminButton
              variant="outlined"
              danger
              onClick={() => onReject(data)}
            >
              {t('adminReject')}
            </AdminButton>
            <AdminButton onClick={() => onApprove(data)}>
              {t('adminApproveAndIssue')}
            </AdminButton>
          </footer>
        )}
      </StyledRegistrationDetail>
    </Drawer>
  );
};

export default RegistrationDetailDrawer;
