import {
  GridViewOutlined as DashboardIcon,
  PeopleAltOutlined as CandidatesIcon,
  HowToRegOutlined as RegistrationsIcon,
  CardMembershipOutlined as CertificatesIcon,
  SettingsOutlined as SettingsIcon,
} from '@mui/icons-material';
import Home from '@src/pages/Home';
import Handbook from '@src/pages/Handbook';
import Lookup from '@src/pages/Lookup';
import Registration from '@src/pages/Registration';
import AdminLogin from '@src/pages/AdminLogin';
import Dashboard from '@src/pages/Dashboard';
import AdminCandidates from '@src/pages/AdminCandidates';
import AdminRegistrations from '@src/pages/AdminRegistrations';
import AdminCertificates from '@src/pages/AdminCertificates';
import AdminSettings from '@src/pages/AdminSettings';
import routes from '@src/constants/route';

// isPrivate: false → trang công khai cho guest. layout: true thì render trong
// PublicLayout (header + footer chung), nav: true để hiện trên menu header.
// isPrivate: true → trang admin: cần đăng nhập, render trong AdminLayout (có
// sidebar), path đặt dưới /admin. sidebar: true để hiện trên menu sidebar.
export default [
  {
    name: 'home',
    path: routes.HOME,
    component: Home,
    exact: true,
    restricted: false,
    isPrivate: false,
    sidebar: false,
    layout: true,
    nav: true,
  },
  {
    name: 'handbook',
    path: routes.HANDBOOK,
    component: Handbook,
    exact: true,
    restricted: false,
    isPrivate: false,
    sidebar: false,
    layout: true,
    nav: true,
  },
  {
    name: 'lookup',
    path: routes.LOOKUP,
    component: Lookup,
    exact: true,
    restricted: false,
    isPrivate: false,
    sidebar: false,
    layout: true,
    nav: true,
  },
  {
    name: 'registration',
    path: routes.REGISTRATION,
    component: Registration,
    exact: true,
    restricted: false,
    isPrivate: false,
    sidebar: false,
    layout: true,
    nav: true,
  },
  {
    name: 'adminLogin',
    path: routes.ADMIN_LOGIN,
    component: AdminLogin,
    exact: true,
    restricted: true,
    isPrivate: false,
    sidebar: false,
  },
  {
    name: 'dashboard',
    path: routes.ADMIN_DASHBOARD,
    component: Dashboard,
    icon: DashboardIcon,
    exact: true,
    restricted: false,
    isPrivate: true,
    sidebar: true,
  },
  {
    name: 'adminCandidates',
    path: routes.ADMIN_CANDIDATES,
    component: AdminCandidates,
    icon: CandidatesIcon,
    exact: true,
    restricted: false,
    isPrivate: true,
    sidebar: true,
  },
  {
    name: 'adminRegistrations',
    path: routes.ADMIN_REGISTRATIONS,
    component: AdminRegistrations,
    icon: RegistrationsIcon,
    exact: true,
    restricted: false,
    isPrivate: true,
    sidebar: true,
  },
  {
    name: 'adminCertificates',
    path: routes.ADMIN_CERTIFICATES,
    component: AdminCertificates,
    icon: CertificatesIcon,
    exact: true,
    restricted: false,
    isPrivate: true,
    sidebar: true,
  },
  {
    name: 'adminSettings',
    path: routes.ADMIN_SETTINGS,
    component: AdminSettings,
    icon: SettingsIcon,
    exact: true,
    restricted: false,
    isPrivate: true,
    sidebar: true,
  },
];
