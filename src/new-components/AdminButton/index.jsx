import React from 'react';
import { CircularProgress } from '@mui/material';
import Button from '@src/new-components/Button';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';

const COMPACT = { padding: '8px 18px', fontSize: 14, lineHeight: 1.5 };

const DANGER = {
  contained: {
    backgroundColor: COLOR.error,
    color: COLOR.white,
    '&:hover': { backgroundColor: COLOR.error, opacity: 0.9 },
    '&:disabled': {
      backgroundColor: COLOR.error,
      color: COLOR.white,
      opacity: 0.5,
      cursor: 'not-allowed',
      pointerEvents: 'auto',
    },
  },
  outlined: {
    color: COLOR.error,
    borderColor: COLOR.error,
    '&:hover': {
      borderColor: COLOR.error,
      backgroundColor: TRANSPARENT_COLOR.error,
    },
  },
  text: {
    color: COLOR.error,
    '&:hover': { backgroundColor: TRANSPARENT_COLOR.error },
  },
};

const FOCUS = {
  '&.Mui-focusVisible': {
    outline: `2px solid ${COLOR.secondary}`,
    outlineOffset: '2px',
  },
};

// Nút dùng trong trang admin: gọn hơn nút CTA của trang công khai, có trạng
// thái `loading` (khóa nút + vòng xoay) và biến thể `danger` cho thao tác xóa.
const AdminButton = ({
  children,
  variant = 'contained',
  danger = false,
  loading = false,
  disabled = false,
  startIcon,
  customStyle,
  ...rest
}) => (
  <Button
    variant={variant}
    disabled={disabled || loading}
    startIcon={
      loading ? <CircularProgress size={16} color="inherit" /> : startIcon
    }
    customStyle={{
      ...COMPACT,
      ...FOCUS,
      ...(danger ? DANGER[variant] : {}),
      ...customStyle,
    }}
    {...rest}
  >
    {children}
  </Button>
);

export default AdminButton;
