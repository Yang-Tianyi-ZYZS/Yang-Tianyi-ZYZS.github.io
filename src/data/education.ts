import type { LocalizedText, TimelineEntry } from '../types';

/** Chiba University Charter: つねに、より高きものをめざして / Always Aim Higher. */
const CHIBA_MOTTO: LocalizedText = {
  zh: '始终向更高处',
  en: 'Always Aim Higher',
  ja: 'つねに、より高きものをめざして',
};

/** Southeast University charter, article 74: 止于至善. English from SEU International Office. */
const SEU_MOTTO: LocalizedText = {
  zh: '止于至善',
  en: 'Pursuit of Excellence',
  ja: '至善に止まる',
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'cfme-postdoc',
    category: 'employment',
    period: {
      zh: '2026.10 – 至今',
      en: 'Oct 2026 – Present',
      ja: '2026年10月 – 現在',
    },
    institution: {
      zh: '千叶大学',
      en: 'Chiba University',
      ja: '千葉大学',
    },
    department: {
      zh: '先端医工学中心',
      en: 'Center for Frontier Medical Engineering',
      ja: 'フロンティア医工学センター',
    },
    role: {
      zh: '特任研究员（博士后研究员）',
      en: 'Specially Appointed Researcher (Postdoctoral Researcher)',
      ja: '特任研究員（博士研究員）',
    },
    location: {
      zh: '日本 · 千叶',
      en: 'Chiba, Japan',
      ja: '日本・千葉',
    },
    motto: CHIBA_MOTTO,
    emblem: '/emblems/chiba-emblem.svg',
    emblemAlt: {
      zh: '千叶大学十角星标识（コミュニケーションマーク）',
      en: 'Chiba University communication mark (decagonal star logo)',
      ja: '千葉大学コミュニケーションマーク（十角星）',
    },
    highlight: 'current',
    badge: {
      zh: '当前职务',
      en: 'Current Position',
      ja: '現職',
    },
  },
  {
    id: 'chiba-phd',
    category: 'education',
    period: {
      zh: '2023.10 – 2026.09',
      en: 'Oct 2023 – Sep 2026',
      ja: '2023年10月 – 2026年9月',
    },
    institution: {
      zh: '千叶大学',
      en: 'Chiba University',
      ja: '千葉大学',
    },
    department: {
      zh: '大学院融合理工学府，基干工学，医工学系',
      en: 'Graduate School of Science and Engineering, Division of Fundamental Engineering, Department of Medical Engineering',
      ja: '大学院融合理工学府 基幹工学専攻 医工学コース',
    },
    role: {
      zh: '医学工程 工学博士',
      en: 'Medical Engineering (Ph.D.)',
      ja: '医工学 博士（工学）',
    },
    location: {
      zh: '日本 · 千叶',
      en: 'Chiba, Japan',
      ja: '日本・千葉',
    },
    url: 'https://www.tms.chiba-u.jp/~yu/#2',
    motto: CHIBA_MOTTO,
    emblem: '/emblems/chiba-emblem.svg',
    emblemAlt: {
      zh: '千叶大学十角星标识（コミュニケーションマーク）',
      en: 'Chiba University communication mark (decagonal star logo)',
      ja: '千葉大学コミュニケーションマーク（十角星）',
    },
  },
  {
    id: 'chiba-meng',
    category: 'education',
    period: {
      zh: '2021.10 – 2023.09',
      en: 'Oct 2021 – Sep 2023',
      ja: '2021年10月 – 2023年9月',
    },
    institution: {
      zh: '千叶大学',
      en: 'Chiba University',
      ja: '千葉大学',
    },
    department: {
      zh: '大学院融合理工学府，基干工学，医工学系',
      en: 'Graduate School of Science and Engineering, Division of Fundamental Engineering, Department of Medical Engineering',
      ja: '大学院融合理工学府 基幹工学専攻 医工学コース',
    },
    role: {
      zh: '医学工程 工学硕士',
      en: 'Medical Engineering (M.Eng.)',
      ja: '医工学 工学修士',
    },
    location: {
      zh: '日本 · 千叶',
      en: 'Chiba, Japan',
      ja: '日本・千葉',
    },
    url: 'https://www.se.chiba-u.jp/',
    motto: CHIBA_MOTTO,
    emblem: '/emblems/chiba-emblem.svg',
    emblemAlt: {
      zh: '千叶大学十角星标识（コミュニケーションマーク）',
      en: 'Chiba University communication mark (decagonal star logo)',
      ja: '千葉大学コミュニケーションマーク（十角星）',
    },
  },
  {
    id: 'seu-ra',
    category: 'employment',
    period: {
      zh: '2020.09 – 2021.01',
      en: 'Sep 2020 – Jan 2021',
      ja: '2020年9月 – 2021年1月',
    },
    institution: {
      zh: '东南大学',
      en: 'Southeast University',
      ja: '東南大学',
    },
    department: {
      zh: '生物科学与医学工程学院',
      en: 'School of Biological Science and Medical Engineering',
      ja: '生物科学・医工学院',
    },
    role: {
      zh: '研究助理',
      en: 'Research Assistant',
      ja: '研究補佐員',
    },
    location: {
      zh: '中国 · 南京',
      en: 'Nanjing, China',
      ja: '中国・南京',
    },
    url: 'https://bme.seu.edu.cn/main.htm',
    motto: SEU_MOTTO,
    emblem: '/emblems/seu-emblem.png',
    emblemAlt: {
      zh: '东南大学校徽',
      en: 'Southeast University emblem',
      ja: '東南大学校章',
    },
  },
  {
    id: 'seu-beng',
    category: 'education',
    period: {
      zh: '2016.08 – 2020.06',
      en: 'Aug 2016 – Jun 2020',
      ja: '2016年8月 – 2020年6月',
    },
    institution: {
      zh: '东南大学',
      en: 'Southeast University',
      ja: '東南大学',
    },
    department: {
      zh: '生物科学与医学工程学院，医学电子方向',
      en: 'School of Biological Science and Medical Engineering (Medical Electronics)',
      ja: '生物科学・医工学院（医用電子分野）',
    },
    role: {
      zh: '生物医学工程 工学学士',
      en: 'Biomedical Engineering (B.Eng.)',
      ja: '生体医工学 工学学士',
    },
    location: {
      zh: '中国 · 南京',
      en: 'Nanjing, China',
      ja: '中国・南京',
    },
    url: 'https://bme.seu.edu.cn/main.htm',
    motto: SEU_MOTTO,
    emblem: '/emblems/seu-emblem.png',
    emblemAlt: {
      zh: '东南大学校徽',
      en: 'Southeast University emblem',
      ja: '東南大学校章',
    },
  },
  {
    id: 'nankai-high-school',
    category: 'education',
    period: {
      zh: '2013.09 – 2016.06',
      en: 'Sep 2013 – Jun 2016',
      ja: '2013年9月 – 2016年6月',
    },
    institution: {
      zh: '南开中学',
      en: 'Nankai High School',
      ja: '南開中学',
    },
    role: {
      zh: '高中',
      en: 'High School',
      ja: '高等学校',
    },
    location: {
      zh: '中国 · 天津',
      en: 'Tianjin, China',
      ja: '中国・天津',
    },
    url: 'https://www.tjnzx.cn/',
    emblem: '/emblems/nankai-emblem.png',
    emblemAlt: {
      zh: '南开中学校徽',
      en: 'Nankai High School emblem',
      ja: '南開中学校章',
    },
    highlight: 'nankai',
    badge: {
      zh: '母校印记',
      en: 'Foundational Milestone',
      ja: '母校の礎',
    },
    note: {
      zh: '允公允能，日新月异 —— 学术志趣与科学思维的启蒙起点。',
      en: 'Dedication to public interests, acquisition of all-round capability, and aspiration for progress with each passing day — a proud formative milestone.',
      ja: '「允公允能、日新月異」—— 科学への志と探究心を育んだ原点。',
    },
  },
];
