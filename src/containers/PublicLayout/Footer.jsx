import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import appRoutes from '@src/router/appRoutes';
import PublicChannelLink from '@src/new-components/PublicChannelLink';
import { OFFICIAL_CHANNELS } from '@src/services/publicInfo';
import { FOOTER_PARTNERS } from './partners';
import { StyledFooter } from './index.style';

const navRoutes = appRoutes.filter((route) => route.nav);

const Footer = () => {
  const { t } = useTranslation();

  return (
    <StyledFooter>
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-wordmark">
            <span>VAIO</span>
            <span className="footer-wordmark-year">2027</span>
          </p>
          <p className="footer-name">{t('pubEventFullName')}</p>
          <p className="footer-slogan">{t('pubSlogan')}</p>
          <ul className="footer-logos" aria-label={t('pubPartnersLabel')}>
            {FOOTER_PARTNERS.map((partner) => (
              <li key={partner.key} className="footer-logo-tile">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="footer-logo"
                />
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer-column" aria-label={t('pubFooterNav')}>
          <h2 className="footer-heading">{t('pubFooterNav')}</h2>
          <ul className="footer-list">
            {navRoutes.map((route) => (
              <li key={route.path}>
                <Link className="footer-link" to={route.path}>
                  {t(route.name)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h2 className="footer-heading">{t('pubOfficialChannels')}</h2>
          <ul className="footer-list">
            {OFFICIAL_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.key}>
                  <PublicChannelLink
                    channel={channel}
                    className="footer-link footer-channel"
                  >
                    <Icon aria-hidden="true" />
                    <span>
                      <span className="footer-channel-label">
                        {t(channel.label)}
                      </span>
                      <span className="footer-channel-value">
                        {channel.value}
                      </span>
                    </span>
                  </PublicChannelLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-disclaimer">{t('pubDisclaimer')}</p>
        <p className="footer-owner">{t('pubOrganisingCommittee')}</p>
      </div>
    </StyledFooter>
  );
};

export default Footer;
