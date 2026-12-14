import type { LocalizedText, ResearchArea, SocialLink } from '../types';

export const PROFILE = {
  avatarUrl: '/avatar.jpg',
  orcidId: '0000-0002-0711-919X',
  email: 'yang_tianyi_zyzs@outlook.com',
  name: {
    zh: '杨天羿',
    en: 'Tianyi Yang',
    ja: '楊 天羿 (YANG Tianyi)',
  } satisfies LocalizedText,
  secondaryName: {
    zh: 'Tianyi Yang · Ph.D.',
    en: '杨天羿 · Ph.D.',
    ja: 'Ph.D. in Engineering',
  } satisfies LocalizedText,
  role: {
    zh: '特任研究员（博士后研究员）',
    en: 'Specially Appointed Researcher (Postdoctoral Researcher)',
    ja: '博士研究員（ポスドク）',
  } satisfies LocalizedText,
  affiliation: {
    zh: '千叶大学 先端医工学中心',
    en: 'Center for Frontier Medical Engineering, Chiba University',
    ja: '千葉大学 フロンティア医工学センター 特任研究員',
  } satisfies LocalizedText,
  shortAffiliation: {
    zh: '千叶大学 · 先端医工学中心',
    en: 'Chiba University · CFME',
    ja: '千葉大学 フロンティア医工学センター',
  } satisfies LocalizedText,
  bio: {
    zh: '致力于开发用于日常生活的心血管监护设备，欢迎邮件联系。',
    en: 'Dedicated to developing cardiovascular monitoring devices for everyday life. Feel free to reach out via email.',
    ja: '日常生活で活用できる心血管モニタリングデバイスの開発に取り組んでいます。メールにてお気軽にご連絡ください。',
  } satisfies LocalizedText,
  heroTagline: {
    zh: '心冲击图（BCG）与无创心血管生理监测',
    en: 'Ballistocardiogram (BCG) & Everyday Cardiovascular Monitoring',
    ja: '心弾動図（BCG）および日常心血管モニタリング研究',
  } satisfies LocalizedText,
  location: {
    zh: '日本 · 千叶',
    en: 'Chiba, Japan',
    ja: '千葉県・日本',
  } satisfies LocalizedText,
  skills: [
    { zh: '心冲击图', en: 'Ballistocardiogram', ja: '心弾動図' },
    { zh: '信号处理', en: 'Signal Processing', ja: '信号処理' },
    { zh: '心血管监测', en: 'Cardiovascular Monitoring', ja: '心血管モニタリング' },
    { zh: '生物医学工程', en: 'Biomedical Engineering', ja: '生体医工学' },
    { zh: 'PCB 设计', en: 'PCB design', ja: 'PCB設計' },
  ] satisfies LocalizedText[],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: 'orcid',
    label: {
      zh: 'ORCID 学术档案',
      en: 'ORCID Profile',
      ja: 'ORCID プロフィール',
    },
    href: 'https://orcid.org/0000-0002-0711-919X',
    value: '0000-0002-0711-919X',
    external: true,
  },
  {
    key: 'researchgate',
    label: {
      zh: 'ResearchGate 主页',
      en: 'ResearchGate',
      ja: 'ResearchGate',
    },
    href: 'https://www.researchgate.net/profile/Tianyi-Yang-25',
    value: 'Tianyi-Yang-25',
    external: true,
  },
  {
    key: 'github',
    label: {
      zh: 'GitHub 主页',
      en: 'GitHub',
      ja: 'GitHub',
    },
    href: 'https://github.com/Yang-Tianyi-ZYZS',
    value: 'Yang-Tianyi-ZYZS',
    external: true,
  },
  {
    key: 'lab',
    label: {
      zh: '俞文伟研究室（千叶大学）',
      en: 'Yu Lab (Chiba University)',
      ja: '兪研究室（千葉大学）',
    },
    href: 'https://www.tms.chiba-u.jp/~yu/#2',
    value: 'tms.chiba-u.jp/~yu',
    external: true,
  },
  {
    key: 'email',
    label: {
      zh: '发送电子邮件',
      en: 'Send Email',
      ja: 'メールを送信',
    },
    href: 'mailto:yang_tianyi_zyzs@outlook.com',
    value: 'yang_tianyi_zyzs@outlook.com',
    external: false,
  },
];

// Research channels ordered per priority: BCG -> mmWave Radar -> Dementia/Digital Health -> MRI and MREPT
export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'bcg',
    code: 'CH-01',
    title: {
      zh: '心冲击图（BCG）与血流动力学机制',
      en: 'Ballistocardiogram (BCG) & Hemodynamics',
      ja: '心弾動図（BCG）および血行動態解析',
    },
    summary: {
      zh: '围绕无创心冲击图个体变异性难题，探索高精度特征成分（H-I-J-K-L）提取及基于 BCG 机制的血压波形分解（BPWD），推动日常化无感心血管监护落地。',
      en: 'Addressing morphological variability in non-invasive BCG signals through high-precision feature extraction (H-I-J-K-L) and BCG-mechanism-based blood pressure waveform decomposition (BPWD) for everyday cardiovascular monitoring.',
      ja: '非侵襲心弾動図（BCG）の波形変動性に対し、高精度な特徴成分（H-I-J-K-L）抽出およびBCGメカニズムに基づく血圧波形分解（BPWD）を研究し、日常的な心血管モニタリングの実現を目指しています。',
    },
    keywords: [
      { zh: 'BCG', en: 'BCG', ja: 'BCG' },
      { zh: 'BPWD', en: 'BPWD', ja: 'BPWD' },
      { zh: '血压', en: 'Blood Pressure', ja: '血圧' },
      { zh: 'H-I-J-K-L', en: 'H-I-J-K-L', ja: 'H-I-J-K-L' },
    ],
  },
  {
    id: 'radar',
    code: 'CH-02',
    title: {
      zh: '毫米波雷达非接触心肺传感',
      en: 'Millimeter-Wave Radar Vital Sensing',
      ja: 'ミリ波レーダによる非接触心拍計測',
    },
    summary: {
      zh: '设计适用于非接触毫米波雷达的信号质量指数（SQI）与子距离单元选择策略，研究测量距离对心率估计精度的影响。',
      en: 'Developing signal quality indexes (SQI) and sub-range bin selection strategies for millimeter-wave radar to enhance robust non-contact heart rate estimation across measurement distances.',
      ja: 'ミリ波レーダ計測における信号品質指標（SQI）とサブレンジビン選択手法を設計し、計測距離の影響を抑えた高精度な非接触心拍推定を実現します。',
    },
    keywords: [
      { zh: '毫米波雷达', en: 'mmWave Radar', ja: 'ミリ波レーダ' },
      { zh: 'SQI', en: 'SQI', ja: 'SQI' },
      { zh: '非接触心率', en: 'Non-Contact HR', ja: '非接触心拍' },
    ],
  },
  {
    id: 'digital-health',
    code: 'CH-03',
    title: {
      zh: '老年认知障碍数字健康与居家监测',
      en: 'Digital Health & Home Dementia Care',
      ja: 'デジタルヘルス・認知症在宅モニタリング',
    },
    summary: {
      zh: '探索痴呆症行为和心理症状（BPSD）的居家移动监测建模，以及融合单通道脑电（EEG）客观评估的 3D 交互式怀旧疗法系统。',
      en: 'Modeling mobile home monitoring for behavioral and psychological symptoms of dementia (BPSD) and objective single-channel EEG evaluation for 3D interactive reminiscence therapy.',
      ja: '認知症の行動・心理症状（BPSD）の在宅モバイルモニタリングモデルや、単一チャネル脳波（EEG）による3D対話型回想法の客観的評価を研究しています。',
    },
    keywords: [
      { zh: 'BPSD', en: 'BPSD', ja: 'BPSD' },
      { zh: '单通道脑电', en: 'Single-Channel EEG', ja: '単一チャネル脳波' },
      { zh: '居家监测', en: 'Home Monitoring', ja: '在宅モニタリング' },
      { zh: '痴呆照护', en: 'Dementia Care', ja: '認知症ケア' },
    ],
  },
  {
    id: 'mrept',
    code: 'CH-04',
    title: {
      zh: 'MRI 和 MREPT',
      en: 'MRI and MREPT',
      ja: 'MRI と MREPT',
    },
    summary: {
      zh: '从功能和概念上看磁共振成像（MRI）：磁体如何形成静磁场、射频信号如何产生图像；以及磁共振电特性成像（MREPT）如何由这些信号估计组织电特性。',
      en: 'MRI as function and concept: how magnets set up the field and how radiofrequency signals form an image, and how MREPT estimates tissue electrical properties from those signals.',
      ja: 'MRIを機能と概念から見る。磁石が静磁場をつくり、高周波信号が画像になる仕組み、およびMREPTがそれらの信号から組織の電気特性を推定する考え方。',
    },
    keywords: [
      { zh: 'MRI', en: 'MRI', ja: 'MRI' },
      { zh: 'MREPT', en: 'MREPT', ja: 'MREPT' },
      { zh: '磁体', en: 'Magnets', ja: '磁石' },
      { zh: '电特性', en: 'Electrical properties', ja: '電気特性' },
    ],
  },
];
