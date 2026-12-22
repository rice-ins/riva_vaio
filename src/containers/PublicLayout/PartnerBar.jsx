import React from 'react';
import { useTranslation } from 'react-i18next';
import { PARTNER_GROUPS } from './partners';
import { StyledPartnerBar } from './index.style';

// Thanh mỏng trên cùng: đơn vị bảo trợ và đơn vị tổ chức. Nằm ngoài header
// dính để header giữ nguyên chiều cao khi cuộn.
const PartnerBar = () => {
  const { t } = useTranslation();

  return (
    <StyledPartnerBar aria-label={t('pubPartnersLabel')}>
      <div className="partner-bar-inner">
        {PARTNER_GROUPS.map((group) => (
          <div key={group.key} className="partner-group">
            <span className="partner-group-label">{t(group.label)}:</span>
            <ul className="partner-list">
              {group.partners.map((partner) => (
                <li key={partner.key} className="partner-item">
                  <img src={partner.logo} alt="" className="partner-logo" />
                  <span>{partner.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </StyledPartnerBar>
  );
};

export default PartnerBar;
