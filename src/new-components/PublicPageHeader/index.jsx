import React from 'react';
import { StyledPublicPageHeader } from './index.style';

// Phần đầu của các trang con công khai: nhãn nhỏ, tiêu đề h1, mô tả.
const PublicPageHeader = ({ eyebrow, title, description, children }) => (
  <StyledPublicPageHeader>
    <div className="page-header-shape" aria-hidden="true" />
    <div className="page-header-inner">
      {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
      <h1 className="page-header-title">{title}</h1>
      {description && <p className="page-header-description">{description}</p>}
      {children}
    </div>
  </StyledPublicPageHeader>
);

export default PublicPageHeader;
