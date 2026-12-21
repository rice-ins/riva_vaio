const RESOURCE = {
  LOGIN: '/auths/login',
  ME: '/me',
  VERIFY_TOKEN: '/auths/verify',

  PUBLIC_CONFIG: '/public/config',
  PUBLIC_LOOKUP: '/public/lookup',
  PUBLIC_CERTIFICATES: '/public/certificates',
  PUBLIC_HANDBOOK: '/public/handbook',
  PUBLIC_REGISTRATIONS: '/public/registrations',

  ADMIN_STATS: '/admin/stats',
  ADMIN_SETTINGS: '/admin/settings',
  ADMIN_CANDIDATES: '/admin/candidates',
  ADMIN_ROUND2: '/admin/round2',
  ADMIN_REGISTRATIONS: '/admin/registrations',
  ADMIN_CERTIFICATES: '/admin/certificates',
  ADMIN_HANDBOOK: '/admin/handbook',
};

const LANGUAGE = { VN: 'vi', EN: 'en' };

const ACCESS_TOKEN_KEY = 'accessToken';

const PAGINATION_LIMIT = 10;

export { RESOURCE, LANGUAGE, ACCESS_TOKEN_KEY, PAGINATION_LIMIT };
