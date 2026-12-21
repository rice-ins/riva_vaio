import React from 'react';
import { StyledPublicInfoList } from './index.style';

// Danh sách nhãn – giá trị. items: [{ key, label, value, badge, wide }].
// Giá trị trống hiện dấu gạch để bố cục không xô lệch.
const PublicInfoList = ({ items, className }) => (
  <StyledPublicInfoList className={className}>
    {items.map((item) => (
      <div
        key={item.key}
        className={`info-item ${item.wide ? 'info-item-wide' : ''}`}
      >
        <dt className="info-label">{item.label}</dt>
        <dd className="info-value">
          <span>{item.value || '—'}</span>
          {item.badge && <span className="info-badge">{item.badge}</span>}
        </dd>
      </div>
    ))}
  </StyledPublicInfoList>
);

export default PublicInfoList;
