import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import AdminButton from '@src/new-components/AdminButton';
import { StyledAdminDialog } from './index.style';

// Hộp thoại xác nhận. Nút hủy đứng trước và được focus mặc định (tắt bằng
// focusCancel={false} khi nội dung có ô nhập cần focus); thao tác không hoàn
// tác được thì truyền `danger`.
const AdminConfirmDialog = ({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel,
  danger = false,
  loading = false,
  confirmDisabled = false,
  error,
  maxWidth = 'xs',
  focusCancel = true,
  onConfirm,
  onClose,
}) => {
  const { t } = useTranslation();

  const handleClose = () => {
    if (!loading) onClose();
  };

  return (
    <StyledAdminDialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth
      aria-labelledby="admin-confirm-dialog-title"
    >
      <DialogTitle id="admin-confirm-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <div className="dialog-text">{children}</div>
        {error && (
          <Alert severity="error" className="dialog-alert">
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <AdminButton
          variant="text"
          onClick={handleClose}
          disabled={loading}
          autoFocus={focusCancel}
        >
          {cancelLabel || t('adminCancel')}
        </AdminButton>
        <AdminButton
          danger={danger}
          loading={loading}
          disabled={confirmDisabled}
          onClick={onConfirm}
        >
          {confirmLabel || t('adminConfirm')}
        </AdminButton>
      </DialogActions>
    </StyledAdminDialog>
  );
};

export default AdminConfirmDialog;
