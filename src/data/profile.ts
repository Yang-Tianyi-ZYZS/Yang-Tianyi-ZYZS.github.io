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

// Research channels ordered per priority: BCG -> mmWave Radar -> Dementia/Digital Health -> MREPT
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
      zh: '磁共振电特性成像与物理信息网络',
      en: 'MREPT & Physics-Informed Neural Networks',
      ja: 'MREPT と物理情報ニューラルネットワーク',
    },
    summary: {
      zh: '结合物理信息神经网络（PINN）与重建误差补偿网络（REC-NN），提升低信噪比条件下的磁共振电特性断层成像（MREPT）重建精度。',
      en: 'Combining Physics-Informed Neural Networks (PINN) and Reconstruction Error Compensation Networks (REC-NN) to improve low-SNR Magnetic Resonance Electrical Properties Tomography (MREPT).',
      ja: '物理情報ニューラルネットワーク（PINN）および再構成誤差補償ネットワーク（REC-NN）を用い、低SNR環境下におけるMREPTの高精度再構成に取り組みました。',
    },
    keywords: [
      { zh: 'MREPT', en: 'MREPT', ja: 'MREPT' },
      { zh: 'PINN', en: 'PINN', ja: 'PINN' },
      { zh: 'REC-NN', en: 'REC-NN', ja: 'REC-NN' },
      { zh: 'MRI', en: 'MRI', ja: 'MRI' },
    ],
  },
];
