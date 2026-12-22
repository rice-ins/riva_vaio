import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextField } from '@mui/material';
import apis from '@src/apis';
import AdminConfirmDialog from '@src/new-components/AdminConfirmDialog';
import useAdminNotify from '@src/hooks/useAdminNotify';

const MAX_REASON_LENGTH = 500;

// Từ chối một yêu cầu chỉnh sửa: bắt buộc nhập lý do (thí sinh sẽ đọc được lý do này).
const RejectDialog = ({ request, onClose, onRejected }) => {
  const { t } = useTranslation();
  const { getErrorText } = useAdminNotify();
  const [reason, setReason] = useState('');
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (request) {
      setReason('');
      setTouched(false);
      setBusy(false);
      setError('');
    }
  }, [request]);

  const trimmed = reason.trim();

  const handleConfirm = async () => {
    setTouched(true);
    if (!trimmed) return;
    setBusy(true);
    setError('');
    try {
      const { result } = await apis.admin.rejectEditRequest(
        request.id,
        trimmed,
      );
      onRejected(result);
    } catch (requestError) {
      setError(getErrorText(requestError, 'adminRejectFailed'));
      setBusy(false);
    }
  };

  return (
    <AdminConfirmDialog
      open={!!request}
      danger
      maxWidth="sm"
      focusCancel={false}
      title={t('adminRejectTitle')}
      confirmLabel={t('adminRejectConfirm')}
      loading={busy}
      error={error}
      onConfirm={handleConfirm}
      onClose={onClose}
    >
      {request && (
        <>
          <p>
            {t('adminRejectText', {
              sbd: request.sbd,
              name: request.fullName,
            })}
          </p>
          <TextField
            label={t('adminRejectReasonLabel')}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            onBlur={() => setTouched(true)}
            required
            fullWidth
            autoFocus
            multiline
            minRows={3}
            margin="dense"
            disabled={busy}
            error={touched && !trimmed}
            helperText={
              touched && !trimmed
                ? t('adminRejectReasonRequired')
                : t('adminRejectReasonHelper')
            }
            inputProps={{ maxLength: MAX_REASON_LENGTH }}
            InputLabelProps={{ shrink: true }}
          />
        </>
      )}
    </AdminConfirmDialog>
  );
};

export default RejectDialog;
