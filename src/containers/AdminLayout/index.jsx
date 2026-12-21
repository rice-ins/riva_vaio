import React from 'react';
import Sidebar from './Sidebar';
import { StyledAdminLayout } from './index.style';

const AdminLayout = ({ children }) => (
  <StyledAdminLayout>
    <Sidebar />
    <main className="admin-layout-content">
      <div className="admin-layout-inner">{children}</div>
    </main>
  </StyledAdminLayout>
);

export default AdminLayout;
