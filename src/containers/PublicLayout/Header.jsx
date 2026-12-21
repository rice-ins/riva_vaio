import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Drawer } from '@mui/material';
import {
  MenuRounded,
  CloseRounded,
  ArrowForwardRounded,
  PhoneRounded,
} from '@mui/icons-material';
import Button from '@src/new-components/Button';
import appRoutes from '@src/router/appRoutes';
import ROUTE from '@src/constants/route';
import { OFFICIAL_CHANNELS } from '@src/services/publicInfo';
import { StyledHeader, StyledMobileMenu } from './index.style';

const navRoutes = appRoutes.filter((route) => route.nav);
// Trang đăng ký là hành động chính của trang: hiện thành nút, không lặp lại
// trong dãy link.
const linkRoutes = navRoutes.filter(
  (route) => route.path !== ROUTE.REGISTRATION,
);
const ctaRoute = navRoutes.find((route) => route.path === ROUTE.REGISTRATION);
const hotline = OFFICIAL_CHANNELS.find((channel) => channel.key === 'hotline');

const Wordmark = ({ label }) => (
  <Link className="wordmark" to={ROUTE.HOME} aria-label={label}>
    <span className="wordmark-name">VAIO</span>
    <span className="wordmark-year">2027</span>
  </Link>
);

const Header = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <StyledHeader className={scrolled ? 'header-scrolled' : ''}>
      <div className="header-inner">
        <Wordmark label={t('pubWordmarkLabel')} />

        <nav className="header-nav" aria-label={t('pubMainNav')}>
          {linkRoutes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              exact={route.exact}
              className="header-link"
              activeClassName="header-link-active"
            >
              {t(route.name)}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {ctaRoute && (
            <Button
              component={Link}
              to={ctaRoute.path}
              className="header-cta"
              endIcon={<ArrowForwardRounded />}
            >
              {t(ctaRoute.name)}
            </Button>
          )}
          <button
            type="button"
            className="header-menu-button"
            aria-label={t('pubOpenMenu')}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuRounded aria-hidden="true" />
          </button>
        </div>
      </div>

      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        PaperProps={{ 'aria-label': t('pubMainNav') }}
      >
        <StyledMobileMenu>
          <div className="menu-top">
            <Wordmark label={t('pubWordmarkLabel')} />
            <button
              type="button"
              className="menu-close"
              aria-label={t('pubCloseMenu')}
              onClick={() => setMenuOpen(false)}
            >
              <CloseRounded aria-hidden="true" />
            </button>
          </div>
          <nav className="menu-nav" aria-label={t('pubMainNav')}>
            {navRoutes.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                exact={route.exact}
                className="menu-link"
                activeClassName="menu-link-active"
                onClick={() => setMenuOpen(false)}
              >
                {t(route.name)}
              </NavLink>
            ))}
          </nav>
          {hotline && (
            <a className="menu-hotline" href={hotline.href}>
              <PhoneRounded aria-hidden="true" />
              <span>
                <span className="menu-hotline-label">
                  {t('pubHotlineSupport')}
                </span>
                <span className="menu-hotline-value">{hotline.value}</span>
              </span>
            </a>
          )}
        </StyledMobileMenu>
      </Drawer>
    </StyledHeader>
  );
};

export default Header;
