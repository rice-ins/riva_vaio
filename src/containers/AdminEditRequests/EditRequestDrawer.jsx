import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Drawer, IconButton } from '@mui/material';
import { CloseRounded as CloseIcon } from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import AdminStatusChip from '@src/new-components/AdminStatusChip';
import { formatDate, formatDateTime } from '@src/utils/adminDate';
import { COMPARE_FIELDS, STATUS, STATUS_TONE } from './helpers';
import { StyledEditRequestDetail } from './index.style';

const show = (value, isDate) => {
  if (value === null || value === undefined || value === '') return '';
  return isDate ? formatDate(value) : String(value);
};

// So sánh thông tin lúc thí sinh gửi yêu cầu với thông tin thí sinh muốn sửa,
// từng trường một; trường cần sửa được tô nền và gắn nhãn.
const EditRequestDrawer = ({ request, onClose, onApprove, onReject }) => {
  const { t } = useTranslation();
  const open = !!request;
  // Giữ nội dung lần mở gần nhất trong lúc ngăn kéo trượt ra để không bị trống.
  const lastRef = useRef(null);
  if (request) lastRef.current = request;
  const data = request || lastRef.current || {};
  const original = data.original || {};
  const requested = data.requested || {};
  const changedFields = data.changedFields || [];

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <StyledEditRequestDetail
        role="dialog"
        aria-labelledby="edit-request-detail-title"
      >
        <header className="detail-header">
          <div className="detail-heading">
            <h2 id="edit-request-detail-title" className="detail-title">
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
                <dd>{formatDateTime(data.createdAt) || '—'}</dd>
              </div>
              {data.status !== STATUS.PENDING && (
                <>
                  <div>
                    <dt>{t('adminHandledAt')}</dt>
                    <dd>{formatDateTime(data.handledAt) || '—'}</dd>
                  </div>
                  {data.handledBy && (
                    <div>
                      <dt>{t('adminHandledBy')}</dt>
                      <dd>{data.handledBy}</dd>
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
            {t('adminCompareChanged', { total: changedFields.length })}
          </p>

          <div className="detail-compare">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t('adminCompareField')}</th>
                  <th scope="col">{t('adminCompareOriginal')}</th>
                  <th scope="col">{t('adminCompareRequested')}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_FIELDS.map(({ name, label, date }) => {
                  const changed = changedFields.includes(name);
                  const before = show(original[name], date);
                  const after = show(requested[name], date);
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
              {t('adminApproveEdit')}
            </AdminButton>
          </footer>
        )}
      </StyledEditRequestDetail>
    </Drawer>
  );
};

export default EditRequestDrawer;
