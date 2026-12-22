// Nội dung trang chủ. Số liệu, ngày giờ, tên đơn vị lấy nguyên từ sổ tay
// VAIO 2027 của Ban Tổ chức; phần chữ là key i18n.
import {
  SearchRounded,
  DriveFileRenameOutlineRounded,
  MenuBookOutlined,
} from '@mui/icons-material';
import ROUTE from '@src/constants/route';

export const VALUES = [
  'homeValueConfident',
  'homeValueHonest',
  'homeValueCreative',
];

export const GUIDE = [
  {
    key: 'lookup',
    icon: SearchRounded,
    title: 'homeGuideLookupTitle',
    description: 'homeGuideLookupDesc',
    cta: 'homeGuideLookupCta',
    to: ROUTE.LOOKUP,
  },
  {
    key: 'editRequest',
    icon: DriveFileRenameOutlineRounded,
    title: 'homeGuideEditTitle',
    description: 'homeGuideEditDesc',
    cta: 'homeGuideEditCta',
    to: ROUTE.LOOKUP,
  },
  {
    key: 'handbook',
    icon: MenuBookOutlined,
    title: 'homeGuideHandbookTitle',
    description: 'homeGuideHandbookDesc',
    cta: 'homeGuideHandbookCta',
    to: ROUTE.HANDBOOK,
  },
];

export const GOALS = [
  {
    key: 'passion',
    title: 'homeGoalPassionTitle',
    description: 'homeGoalPassionDesc',
  },
  {
    key: 'ability',
    title: 'homeGoalAbilityTitle',
    description: 'homeGoalAbilityDesc',
  },
  {
    key: 'global',
    title: 'homeGoalGlobalTitle',
    description: 'homeGoalGlobalDesc',
  },
];

export const STATS = [
  { key: 'rounds', value: '02', label: 'homeStatRounds' },
  { key: 'finalists', value: '118', label: 'homeStatFinalists' },
  { key: 'hours', value: '06', label: 'homeStatHours' },
  { key: 'fields', value: '11', label: 'homeStatFields' },
  { key: 'teams', value: '02', label: 'homeStatTeams' },
  { key: 'selected', value: '08', label: 'homeStatSelected' },
];

export const JOURNEY = [
  {
    key: 'round1',
    when: 'homeJourneyRound1When',
    title: 'homeJourneyRound1Title',
    description: 'homeJourneyRound1Desc',
  },
  {
    key: 'final',
    when: 'homeJourneyFinalWhen',
    title: 'homeJourneyFinalTitle',
    description: 'homeJourneyFinalDesc',
    highlight: true,
  },
  {
    key: 'selection',
    when: 'homeJourneySelectionWhen',
    title: 'homeJourneySelectionTitle',
    description: 'homeJourneySelectionDesc',
  },
  {
    key: 'training',
    when: 'homeJourneyTrainingWhen',
    title: 'homeJourneyTrainingTitle',
    description: 'homeJourneyTrainingDesc',
  },
  {
    key: 'iaio',
    when: 'homeJourneyIaioWhen',
    title: 'homeJourneyIaioTitle',
    description: 'homeJourneyIaioDesc',
  },
];

export const ORGANISERS = [
  {
    key: 'host',
    role: 'homeOrgHostRole',
    name: 'homeOrgHostName',
  },
  {
    key: 'organiser',
    role: 'homeOrgOrganiserRole',
    name: 'homeOrgOrganiserName',
    description: 'homeOrgOrganiserDesc',
  },
  {
    key: 'partner',
    role: 'homeOrgPartnerRole',
    name: 'homeOrgPartnerName',
    description: 'homeOrgPartnerDesc',
  },
];

export const SCHEDULE = [
  {
    key: 'welcome',
    when: 'homeScheduleWelcomeWhen',
    what: 'homeScheduleWelcomeWhat',
    time: '13:30–16:00',
  },
  {
    key: 'exam',
    when: 'homeScheduleExamWhen',
    what: 'homeScheduleExamWhat',
    time: '08:00–14:00',
  },
  {
    key: 'closing',
    when: 'homeScheduleClosingWhen',
    what: 'homeScheduleClosingWhat',
    time: '15:00–17:30',
  },
  {
    key: 'selection',
    when: 'homeScheduleSelectionWhen',
    what: 'homeScheduleSelectionWhat',
  },
  {
    key: 'iaio',
    when: 'homeScheduleIaioWhen',
    what: 'homeScheduleIaioWhat',
  },
];
