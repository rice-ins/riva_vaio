import React from 'react';
import { StyledAdminPageHeader } from './index.style';

// Đầu trang admin: tiêu đề + mô tả ngắn bên trái, nhóm nút hành động bên phải.
const AdminPageHeader = ({ title, description, actions }) => (
  <StyledAdminPageHeader>
    <div className="page-header-text">
      <h1 className="page-header-title">{title}</h1>
      {description && <p className="page-header-description">{description}</p>}
    </div>
    {actions && <div className="page-header-actions">{actions}</div>}
  </StyledAdminPageHeader>
);

export default AdminPageHeader;
