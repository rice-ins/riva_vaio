// Nội dung trang sổ tay, rút gọn từ sổ tay Vòng chung kết quốc gia VAIO 2027
// của Ban Tổ chức. Giờ giấc và số liệu giữ nguyên; phần chữ là key i18n.

// id cũng là hash trên URL (/so-tay#chuong-trinh).
export const SECTIONS = [
  { id: 'chao-mung', nav: 'hbNavWelcome' },
  { id: 'chuong-trinh', nav: 'hbNavProgramme' },
  { id: 'dia-diem', nav: 'hbNavVenue' },
  { id: 'can-biet', nav: 'hbNavFacts' },
  { id: 'linh-vuc', nav: 'hbNavFields' },
  { id: 'noi-quy', nav: 'hbNavRules' },
  { id: 'checklist', nav: 'hbNavChecklist' },
  { id: 'giai-thuong', nav: 'hbNavAwards' },
  { id: 'kenh-chinh-thuc', nav: 'hbNavChannels' },
  { id: 'tai-so-tay', nav: 'hbNavDownload' },
];

export const LETTER = ['hbLetter1', 'hbLetter2', 'hbLetter3'];

export const PROGRAMME_DAYS = [
  {
    key: 'day1',
    date: '09.01.2027',
    weekday: 'hbDay1Weekday',
    title: 'hbDay1Title',
    rows: [
      { time: '13:30–14:00', text: 'hbDay1Row1' },
      { time: '14:00–14:30', text: 'hbDay1Row2' },
      { time: '14:30–16:00', text: 'hbDay1Row3' },
    ],
    note: 'hbDay1Note',
  },
  {
    key: 'day2',
    date: '10.01.2027',
    weekday: 'hbDay2Weekday',
    title: 'hbDay2Title',
    summary: 'hbDay2Summary',
    rows: [
      { time: '07:00–07:30', text: 'hbDay2Row1' },
      { time: '07:30–08:00', text: 'hbDay2Row2' },
      { time: '08:00–14:00', text: 'hbDay2Row3', highlight: true },
      { time: '14:00–14:15', text: 'hbDay2Row4' },
      { time: 'hbDay2Row5Time', text: 'hbDay2Row5', timeIsKey: true },
      { time: '15:00–17:30', text: 'hbDay2Row6' },
    ],
    note: 'hbDay2Note',
  },
];

export const CLOSING_ITEMS = [
  'hbClosingItem1',
  'hbClosingItem2',
  'hbClosingItem3',
];

export const VENUE_ZONES = [
  { key: 'checkin', title: 'hbZoneCheckinTitle', text: 'hbZoneCheckinText' },
  { key: 'exam', title: 'hbZoneExamTitle', text: 'hbZoneExamText' },
  { key: 'support', title: 'hbZoneSupportTitle', text: 'hbZoneSupportText' },
  { key: 'ceremony', title: 'hbZoneCeremonyTitle', text: 'hbZoneCeremonyText' },
];

export const FACTS = [
  { key: 'fee', title: 'hbFactFeeTitle', text: 'hbFactFeeText' },
  { key: 'who', title: 'hbFactWhoTitle', text: 'hbFactWhoText' },
  { key: 'format', title: 'hbFactFormatTitle', text: 'hbFactFormatText' },
  { key: 'platform', title: 'hbFactPlatformTitle', text: 'hbFactPlatformText' },
  { key: 'grading', title: 'hbFactGradingTitle', text: 'hbFactGradingText' },
  { key: 'duration', title: 'hbFactDurationTitle', text: 'hbFactDurationText' },
];

// english: tên thuật ngữ gốc, hiện kèm dưới tên tiếng Việt.
export const FIELDS = [
  { no: '01', name: 'hbField01', english: 'Machine Learning' },
  { no: '02', name: 'hbField02', english: 'Unsupervised Learning' },
  { no: '03', name: 'hbField03', english: 'Metrics & Correlation' },
  { no: '04', name: 'hbField04', english: 'Deep Learning' },
  { no: '05', name: 'hbField05', english: 'Natural Language Processing' },
  { no: '06', name: 'hbField06', english: 'Reinforcement Learning' },
  { no: '07', name: 'hbField07', english: 'AI Search' },
  { no: '08', name: 'hbField08', english: 'Constraint Satisfaction' },
  { no: '09', name: 'hbField09', english: 'Computer Vision' },
  { no: '10', name: 'hbField10', english: 'Logical Reasoning' },
  { no: '11', name: 'hbField11', english: 'Responsible AI' },
];

export const RULES_DO = ['hbDo1', 'hbDo2', 'hbDo3', 'hbDo4', 'hbDo5'];

export const RULES_DONT = ['hbDont1', 'hbDont2', 'hbDont3', 'hbDont4'];

export const CHECKLISTS = [
  {
    key: 'before',
    title: 'hbCheckBeforeTitle',
    items: [
      'hbCheckBefore1',
      'hbCheckBefore2',
      'hbCheckBefore3',
      'hbCheckBefore4',
    ],
  },
  {
    key: 'during',
    title: 'hbCheckDuringTitle',
    items: [
      'hbCheckDuring1',
      'hbCheckDuring2',
      'hbCheckDuring3',
      'hbCheckDuring4',
    ],
  },
];

export const AWARDS = [
  'hbAwardFirst',
  'hbAwardSecond',
  'hbAwardThird',
  'hbAwardMerit',
];
