import React from 'react';
import { StyledAdminStatusChip } from './index.style';

// Nhãn trạng thái nhỏ. tone: success | warning | error | info | neutral.
// Luôn có chữ (và icon nếu truyền) để không chỉ dựa vào màu.
const AdminStatusChip = ({ tone = 'neutral', icon, children, ...rest }) => (
  <StyledAdminStatusChip tone={tone} {...rest}>
    {icon}
    <span>{children}</span>
  </StyledAdminStatusChip>
);

export default AdminStatusChip;
