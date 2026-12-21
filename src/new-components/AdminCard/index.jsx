import React from 'react';
import { StyledAdminCard } from './index.style';

// Thẻ nền trắng cho một khối nội dung trong trang admin.
const AdminCard = ({
  title,
  description,
  actions,
  children,
  flush = false,
  className,
  ...rest
}) => (
  <StyledAdminCard className={className} flush={flush} {...rest}>
    {(title || actions) && (
      <div className="admin-card-header">
        <div className="admin-card-heading">
          {title && <h2 className="admin-card-title">{title}</h2>}
          {description && (
            <p className="admin-card-description">{description}</p>
          )}
        </div>
        {actions && <div className="admin-card-actions">{actions}</div>}
      </div>
    )}
    <div className="admin-card-body">{children}</div>
  </StyledAdminCard>
);

export default AdminCard;
