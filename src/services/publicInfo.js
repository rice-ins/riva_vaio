// Kênh thông tin chính thức của Ban Tổ chức VAIO (theo sổ tay VAIO 2027).
import {
  LanguageRounded,
  FacebookRounded,
  MailOutlineRounded,
  PhoneRounded,
} from '@mui/icons-material';

export const EVENT_NAME = 'VAIO 2027';

export const OFFICIAL_CHANNELS = [
  {
    key: 'website',
    label: 'pubChannelWebsite',
    value: 'iaio.vn',
    href: 'https://iaio.vn',
    external: true,
    icon: LanguageRounded,
  },
  {
    key: 'fanpage',
    label: 'pubChannelFanpage',
    value: 'facebook.com/iaiovn',
    href: 'https://facebook.com/iaiovn',
    external: true,
    icon: FacebookRounded,
  },
  {
    key: 'email',
    label: 'pubChannelEmail',
    value: 'info@iaio.vn',
    href: 'mailto:info@iaio.vn',
    icon: MailOutlineRounded,
  },
  {
    key: 'hotline',
    label: 'pubChannelHotline',
    value: '0904 967 967',
    href: 'tel:0904967967',
    icon: PhoneRounded,
  },
];
