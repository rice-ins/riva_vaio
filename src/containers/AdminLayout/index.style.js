import { alpha, styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import {
  BOX_SHADOW,
  BREAKPOINTS,
  HEADING_FONT_FAMILY,
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_COLLAPSED,
} from '@src/styles/config';

export const StyledAdminLayout = styled('div')`
  display: flex;
  min-height: 100vh;

  .admin-layout-content {
    flex: 1;
    min-width: 0;
    padding: 24px;
  }

  .admin-layout-inner {
    max-width: 1440px;
    margin: 0 auto;
  }

  @media (max-width: ${BREAKPOINTS.SM}px) {
    .admin-layout-content {
      padding: 16px 12px;
    }
  }
`;

// Giữ chỗ cho sidebar trong luồng. Màn hình hẹp chỉ giữ chỗ dải icon, phần mở
// rộng phủ lên nội dung.
export const StyledSidebarSlot = styled('div', {
  shouldForwardProp: (prop) => !['open', 'narrow'].includes(prop),
})`
  flex-shrink: 0;
  width: ${({ open, narrow }) =>
    open && !narrow ? SIDEBAR_WIDTH : SIDEBAR_WIDTH_COLLAPSED}px;
  transition: width 0.2s;

  .sidebar-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1099;
    background-color: ${alpha(COLOR.black, 0.32)};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const StyledSidebar = styled('nav', {
  shouldForwardProp: (prop) => !['open', 'overlay'].includes(prop),
})`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 100vh;
  width: ${({ open }) => (open ? SIDEBAR_WIDTH : SIDEBAR_WIDTH_COLLAPSED)}px;
  padding: 12px;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: auto;
  background-color: ${COLOR.white};
  border-right: 1px solid ${COLOR.border};
  box-shadow: ${({ overlay }) => (overlay ? BOX_SHADOW : 'none')};
  transition: width 0.2s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  .sidebar-top {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .sidebar-toggle {
    flex-shrink: 0;
    width: 38px;
    height: 38px;
    color: ${COLOR.text};
  }

  .sidebar-brand {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 17px;
    font-weight: 600;
    white-space: nowrap;
    color: ${COLOR.text};
  }

  .sidebar-menu {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 40px;
    padding: 9px;
    box-sizing: border-box;
    border-radius: 8px;
    color: ${COLOR.text};
    text-decoration: none;
    font-size: 14px;
    white-space: nowrap;

    &:hover {
      background-color: ${TRANSPARENT_COLOR.dark};
    }

    &:focus-visible {
      outline: 2px solid ${COLOR.secondary};
      outline-offset: -2px;
    }

    svg {
      flex-shrink: 0;
    }
  }

  .sidebar-item-active {
    font-weight: 700;
    background-color: ${TRANSPARENT_COLOR.primary};

    &:hover {
      background-color: ${TRANSPARENT_COLOR.primary};
    }
  }

  .sidebar-bottom {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: auto;
    padding-top: 12px;
    border-top: 1px solid ${COLOR.border};
  }

  .sidebar-account {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 40px;
    padding: 4px 9px;
    box-sizing: border-box;
    color: ${COLOR.textSecondary};

    svg {
      flex-shrink: 0;
    }
  }

  .sidebar-account-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .sidebar-account-label {
    font-size: 11px;
    line-height: 1.4;
  }

  .sidebar-account-email {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
    font-weight: 600;
    color: ${COLOR.text};
  }

  .sidebar-logout {
    width: 100%;
    border: none;
    background: none;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
  }
`;
