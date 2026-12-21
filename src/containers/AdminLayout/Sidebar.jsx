import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconButton, useMediaQuery } from '@mui/material';
import {
  AccountCircleOutlined as AccountIcon,
  LogoutRounded as LogoutIcon,
  MenuRounded as MenuIcon,
} from '@mui/icons-material';
import appRoutes from '@src/router/appRoutes';
import actions from '@src/redux/actions';
import { BREAKPOINTS } from '@src/styles/config';
import { StyledSidebar, StyledSidebarSlot } from './index.style';

const sidebarRoutes = appRoutes.filter(
  (route) => route.isPrivate && route.sidebar,
);

const NARROW_QUERY = `(max-width:${BREAKPOINTS.MD - 1}px)`;

// Màn hình rộng: sidebar nằm trong luồng, thu gọn / mở rộng bằng nút menu.
// Màn hình hẹp (laptop nhỏ, tablet): luôn giữ dải icon 62px; mở rộng thì
// sidebar phủ lên nội dung và tự đóng khi chọn trang, bấm ra ngoài hoặc Esc.
const Sidebar = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const { openSidebar } = useSelector((state) => state.layout);
  const { user } = useSelector((state) => state.auth);
  const narrow = useMediaQuery(NARROW_QUERY);
  const overlay = narrow && openSidebar;

  const setOpen = (open) =>
    dispatch(actions.layout.handleChangeOpenSidebar(open));

  useEffect(() => {
    if (narrow) setOpen(false);
  }, [narrow, location.pathname]);

  useEffect(() => {
    if (!overlay) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [overlay]);

  const handleLogout = () => dispatch(actions.auth.logout());

  const email = (user && user.email) || '';

  return (
    <StyledSidebarSlot open={openSidebar} narrow={narrow}>
      {overlay && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
      <StyledSidebar
        open={openSidebar}
        overlay={overlay}
        aria-label={t('adminNavigation')}
      >
        <div className="sidebar-top">
          <IconButton
            className="sidebar-toggle"
            onClick={() => setOpen(!openSidebar)}
            aria-label={t(
              openSidebar ? 'adminCollapseSidebar' : 'adminExpandSidebar',
            )}
            aria-expanded={openSidebar}
          >
            <MenuIcon />
          </IconButton>
          {openSidebar && (
            <span className="sidebar-brand">{t('adminBrand')}</span>
          )}
        </div>
        <div className="sidebar-menu">
          {sidebarRoutes.map(({ name, path, icon: Icon, exact }) => (
            <NavLink
              key={path}
              to={path}
              exact={exact}
              className="sidebar-item"
              activeClassName="sidebar-item-active"
              title={openSidebar ? undefined : t(name)}
              aria-label={t(name)}
            >
              <Icon fontSize="small" />
              {openSidebar && <span>{t(name)}</span>}
            </NavLink>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div
            className="sidebar-account"
            title={email ? t('adminSignedInAs', { email }) : undefined}
          >
            <AccountIcon fontSize="small" aria-hidden="true" />
            {openSidebar && (
              <div className="sidebar-account-text">
                <span className="sidebar-account-label">
                  {t('adminSignedIn')}
                </span>
                <span className="sidebar-account-email">{email || '—'}</span>
              </div>
            )}
          </div>
          <button
            type="button"
            className="sidebar-item sidebar-logout"
            onClick={handleLogout}
            title={openSidebar ? undefined : t('logout')}
            aria-label={t('logout')}
          >
            <LogoutIcon fontSize="small" />
            {openSidebar && <span>{t('logout')}</span>}
          </button>
        </div>
      </StyledSidebar>
    </StyledSidebarSlot>
  );
};

export default Sidebar;
