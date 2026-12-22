// Logo các đơn vị bảo trợ và tổ chức, hiện trên thanh đầu trang và chân trang
// (theo rivaglobal.vn).
import iaioLogo from '@src/assets/logo/IAIO2027.svg';
import unescoLogo from '@src/assets/logo/unesco-logo.svg';
import ircaiLogo from '@src/assets/logo/IRCAI.svg';
import nicLogo from '@src/assets/logo/nic-logo.png';
import rivaLogo from '@src/assets/logo/riva-logo.png';

const IAIO = { key: 'iaio', name: 'IAIO 2027', logo: iaioLogo };
const UNESCO = { key: 'unesco', name: 'UNESCO', logo: unescoLogo };
const IRCAI = { key: 'ircai', name: 'IRCAI', logo: ircaiLogo };
const NIC = { key: 'nic', name: 'NIC', logo: nicLogo };
const RIVA = { key: 'riva', name: 'RIVA', logo: rivaLogo };

// Thanh đầu trang: nhóm theo vai trò, `label` là key i18n.
export const PARTNER_GROUPS = [
  { key: 'patrons', label: 'pubPatrons', partners: [UNESCO, IRCAI] },
  { key: 'organisers', label: 'pubOrganisers', partners: [NIC, RIVA] },
];

// Hàng logo ở chân trang.
export const FOOTER_PARTNERS = [IAIO, NIC, RIVA, UNESCO, IRCAI];
