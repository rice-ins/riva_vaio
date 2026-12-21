import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import AdminButton from '@src/new-components/AdminButton';
import { StyledApproveResultDialog } from './index.style';

// Kết quả duyệt: danh sách đã duyệt kèm SBD vòng 2 vừa cấp, và danh sách bị
// bỏ qua kèm lý do. `result.rows` là các đăng ký đã gửi đi, để hiện họ tên.
const ApproveResultDialog = ({ result, onClose }) => {
  const { t } = useTranslation();
  if (!result) return null;

  const approved = result.approved || [];
  const skipped = result.skipped || [];
  const rowById = (result.rows || []).reduce(
    (acc, row) => ({ ...acc, [row.id]: row }),
    {},
  );

  return (
    <StyledApproveResultDialog
      open
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="approve-result-title"
    >
      <DialogTitle id="approve-result-title">
        {t('adminApproveResultTitle')}
      </DialogTitle>
      <DialogContent>
        <Alert severity={approved.length ? 'success' : 'warning'}>
          {t('adminApproveResultSummary', {
            approved: approved.length,
            skipped: skipped.length,
          })}
        </Alert>

        {approved.length > 0 && (
          <>
            <h3 className="result-heading">
              {t('adminApproveResultApproved', { total: approved.length })}
            </h3>
            <div className="result-table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{t('adminFieldSbd')}</th>
                    <th scope="col">{t('adminFieldFullName')}</th>
                    <th scope="col">{t('adminFieldSbd2')}</th>
                  </tr>
                </thead>
                <tbody>
                  {approved.map((item) => (
                    <tr key={item.id}>
                      <td>{item.sbd}</td>
                      <td>{(rowById[item.id] || {}).fullName || '—'}</td>
                      <td className="result-sbd2">{item.sbd2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {skipped.length > 0 && (
          <>
            <h3 className="result-heading">
              {t('adminApproveResultSkipped', { total: skipped.length })}
            </h3>
            <div className="result-table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{t('adminFieldSbd')}</th>
                    <th scope="col">{t('adminFieldFullName')}</th>
                    <th scope="col">{t('adminApproveResultReason')}</th>
                  </tr>
                </thead>
                <tbody>
                  {skipped.map((item) => {
                    const row = rowById[item.id] || {};
                    return (
                      <tr key={item.id}>
                        <td>{row.sbd || '—'}</td>
                        <td>{row.fullName || '—'}</td>
                        <td className="result-reason">
                          {t(`adminSkipReason_${item.reason}`, {
                            defaultValue: item.reason || '—',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <AdminButton onClick={onClose}>{t('adminClose')}</AdminButton>
      </DialogActions>
    </StyledApproveResultDialog>
  );
};

export default ApproveResultDialog;
