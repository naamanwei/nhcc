import type { L } from './data/church';

export const langs = ['zh', 'en'] as const;
export type Lang = (typeof langs)[number];

export const t = (lang: Lang, v: L) => v[lang];
export const other = (lang: Lang): Lang => (lang === 'zh' ? 'en' : 'zh');
export const href = (lang: Lang, path = '') => {
  if (!path) return `/${lang}/`;
  const [p, hash] = path.split('#');
  return `/${lang}/${p}/${hash ? `#${hash}` : ''}`;
};

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));

export type NavItem = { label: L; path: string; external?: boolean };
export type NavGroup = { label: L; path?: string; items?: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: { zh: '关于我们', en: 'About' },
    items: [
      { label: { zh: '认识我们', en: 'About Us' }, path: 'about' },
      { label: { zh: '同工团队', en: 'Meet Our Team' }, path: 'team' },
      { label: { zh: '计划来访', en: 'Plan to Attend' }, path: 'attend' },
    ],
  },
  {
    label: { zh: '教会生活', en: 'Get Connected' },
    items: [
      { label: { zh: '小组', en: 'Small Groups' }, path: 'groups' },
      { label: { zh: '祷告与关怀', en: 'Prayer & Care' }, path: 'care' },
      { label: { zh: '外展宣教', en: 'Outreach' }, path: 'outreach' },
      { label: { zh: '活动', en: 'Events' }, path: 'events' },
    ],
  },
  {
    label: { zh: '家庭', en: 'Family' },
    items: [
      { label: { zh: '儿童', en: 'Kids' }, path: 'kids' },
      { label: { zh: '青少年', en: 'Youth' }, path: 'youth' },
      { label: { zh: '成人', en: 'Adults' }, path: 'adults' },
      { label: { zh: '婚姻与家庭', en: 'Marriage & Family' }, path: 'marriage-family' },
    ],
  },
  { label: { zh: '讲道信息', en: 'Messages' }, path: 'messages' },
];

export const ui = {
  give: { zh: '奉献', en: 'Give' },
  bulletin: { zh: '周报', en: 'Bulletin' },
  language: { zh: 'English', en: '中文' },
  menu: { zh: '菜单', en: 'Menu' },
  close: { zh: '关闭', en: 'Close' },
  welcomeTo: { zh: '欢迎来到', en: 'Welcome to' },
  newTo: { zh: '第一次来北区教会？', en: 'New to NHCC?' },
  newToBody: {
    zh: '我们很高兴认识您！在这里了解崇拜时间、地点，以及第一次来访时可以期待什么。',
    en: 'We’d love to meet you. Find our service times, where we are, and what to expect on your first Sunday.',
  },
  startHere: { zh: '从这里开始', en: 'Start Here' },
  getConnected: { zh: '投入教会生活', en: 'Get Connected' },
  getConnectedBody: {
    zh: '教会不只是主日的一个聚会，而是一个属灵的家。找到适合您和家人的地方，一起在主里扎根。',
    en: 'Church is more than a Sunday service. It’s a family. Find a place for you and your family to put down roots.',
  },
  worshipWithUs: { zh: '欢迎一起敬拜', en: 'Worship With Us' },
  planToAttend: { zh: '计划来访', en: 'Plan to Attend' },
  latestMessage: { zh: '最新讲道', en: 'Latest Message' },
  watchLatest: { zh: '观看更多讲道', en: 'Watch More Messages' },
  upcoming: { zh: '近期聚会与活动', en: 'Upcoming Events' },
  viewAllEvents: { zh: '查看全部活动', en: 'View All Events' },
  bulletinBand: { zh: '本周周报', en: 'This Week’s Bulletin' },
  bulletinBandBody: {
    zh: '报告事项、代祷事项和本周聚会，都在周报里。',
    en: 'Announcements, prayer requests and this week’s gatherings, all in one place.',
  },
  readBulletin: { zh: '阅读周报', en: 'Read the Bulletin' },
  app: { zh: '下载教会 App', en: 'Download Our App' },
  appBody: {
    zh: '在手机上查看活动、奉献和更新个人资料。',
    en: 'Events, giving and your church profile, right on your phone.',
  },
  visit: { zh: '地址', en: 'Visit' },
  call: { zh: '电话', en: 'Call' },
  email: { zh: '电邮', en: 'Email' },
  officeHours: { zh: '办公时间', en: 'Office Hours' },
  touchpoint: { zh: 'TouchPoint 登录', en: 'TouchPoint Login' },
  myGiving: { zh: '我的奉献', en: 'My Giving' },
  contact: { zh: '联络我们', en: 'Contact Us' },
  zoom: { zh: 'Zoom 线上参加', en: 'Join on Zoom' },
  passcode: { zh: '密码', en: 'passcode' },
  directions: { zh: '导航', en: 'Get Directions' },
  learnMore: { zh: '了解更多', en: 'Learn More' },
  onThisPage: { zh: '本页内容', en: 'On this page' },
  weekly: { zh: '每周聚会', en: 'Every Week' },
  ongoing: { zh: '进行中', en: 'Ongoing' },
  rights: { zh: '版权所有', en: 'All rights reserved.' },
} satisfies Record<string, L>;
