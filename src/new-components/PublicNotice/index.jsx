import React from 'react';
import {
  InfoOutlined,
  CheckCircleRounded,
  WarningAmberRounded,
  ErrorOutlineRounded,
} from '@mui/icons-material';
import { StyledPublicNotice } from './index.style';

const TONE_ICON = {
  info: InfoOutlined,
  neutral: InfoOutlined,
  success: CheckCircleRounded,
  warning: WarningAmberRounded,
  error: ErrorOutlineRounded,
};

// Khối thông báo nằm ngay trong trang (không phải snackbar).
// tone: info | neutral | success | warning | error.
// role="alert" cho lỗi cần đọc ngay, role="status" cho trạng thái thường.
const PublicNotice = ({
  tone = 'info',
  title,
  children,
  icon: CustomIcon,
  action,
  role,
  className,
}) => {
  const Icon = CustomIcon || TONE_ICON[tone] || InfoOutlined;

  return (
    <StyledPublicNotice
      className={`notice-${tone} ${className || ''}`}
      role={role}
    >
      <Icon className="notice-icon" aria-hidden="true" />
      <div className="notice-body">
        {title && <p className="notice-title">{title}</p>}
        {children && <div className="notice-text">{children}</div>}
        {action && <div className="notice-action">{action}</div>}
      </div>
    </StyledPublicNotice>
  );
};

export default PublicNotice;
