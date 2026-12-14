import type { Publication } from '../types';

export const PUBLICATIONS: Publication[] = [
  {
    id: 'yuan-2026-measurement',
    putCode: '221429211',
    title:
      'Signal quality indexes for millimeter-wave radar: enhancing heart rate estimation via sub-range bin selection',
    authors: ['Haihang Yuan', 'Tianyi Yang', 'Shao Ying Huang', 'Wenwei Yu'],
    venue: 'Measurement',
    publisher: 'Elsevier BV',
    type: 'journal',
    year: 2026,
    month: 11,
    volume: '289',
    pages: '122639',
    doi: '10.1016/j.measurement.2026.122639',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'radar',
    tags: ['mmWave Radar', 'SQI', 'Heart Rate'],
    highlight: {
      zh: '提出面向毫米波雷达的信号质量指数与子距离单元选择方法，显著提升非接触心率估计稳健性。',
      en: 'Introduces signal quality indexes and sub-range bin selection for millimeter-wave radar to improve non-contact heart rate estimation.',
      ja: 'ミリ波レーダ向け信号品質指標とサブレンジビン選択により、非接触心拍推定精度を向上。',
    },
  },
  {
    id: 'shimoda-2026-sice-le',
    putCode: '',
    title:
      'Measurement Posture Classification Using Random Forest with a Chair-Based Ballistocardiogram and Force Sensing Resistor',
    authors: ['Seitaro Shimoda', 'Tianyi Yang', 'Wenwei Yu'],
    venue: '計測自動制御学会ライフエンジニアリング部門シンポジウム2026, Kagoshima, Japan',
    publisher: '計測自動制御学会',
    type: 'conference',
    year: 2026,
    month: 9,
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'bcg',
    tags: ['BCG', 'Random Forest', 'Oral'],
    conferenceUrl: 'https://www.sice.or.jp/org/le-symposium/2026/',
    highlight: {
      zh: '2026 年 9 月于日本鹿儿岛举行的该研讨会口头发表。',
      en: 'Oral presentation at the September 2026 symposium in Kagoshima.',
      ja: '2026年9月、鹿児島で開催された同シンポジウムの口頭発表。',
    },
  },
  {
    id: 'morant-2026-sensors',
    putCode: '214303395',
    title:
      'FEM-Based Estimation–Correction with Minimal Indentation Set for Internal Cavity Classification and Geometry Estimation in Deformable Objects',
    authors: [
      'Thibaut Morant',
      'María Cordero-Alvarado',
      'Tianyi Yang',
      'Koshi Kurosawa',
      'Yuto Tanizaki',
      'Nahoko Nagano',
      'Wenwei Yu',
    ],
    venue: 'Sensors',
    publisher: 'MDPI AG',
    type: 'journal',
    year: 2026,
    month: 5,
    volume: '26',
    issue: '10',
    pages: '3022',
    doi: '10.3390/s26103022',
    oaUrl: 'https://www.mdpi.com/1424-8220/26/10/3022',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'fem',
    tags: ['FEM', 'Deformable Tissue', 'Estimation'],
    highlight: {
      zh: '基于有限元估计—校正框架与极小压痕集合，实现可变形物体内部空腔分类与几何参数估计。',
      en: 'FEM-based estimation–correction using a minimal indentation set for internal cavity classification and geometry estimation.',
      ja: '有限要素法に基づく推定・補正フレームワークにより、変形体内部空洞の分類と形状推定を実現。',
    },
  },
  {
    id: 'chou-2026-ijhci',
    putCode: '214277897',
    title:
      'Design of 3D Interactive Reminiscence Therapy for Older Adults with Dementia and Its Objective Evaluation with Single-Channel Electroencephalography',
    authors: ['Wen-Huei Chou', 'Ya-Ling Ko', 'Tian-Yi Yang', 'You-Yan Xu', 'Wen-Wei Yu'],
    venue: 'International Journal of Human–Computer Interaction',
    publisher: 'Informa UK Limited',
    type: 'journal',
    year: 2026,
    month: 5,
    pages: '1–36',
    doi: '10.1080/10447318.2026.2664701',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'digital-health',
    tags: ['3D Reminiscence', 'Single-Channel EEG', 'Dementia'],
    highlight: {
      zh: '面向认知障碍老年人设计 3D 交互式怀旧疗法，并结合单通道脑电（EEG）开展客观疗效评估。',
      en: 'Designs 3D interactive reminiscence therapy for older adults with dementia with objective single-channel EEG evaluation.',
      ja: '認知症高齢者を対象とした3D対話型回想法を設計し、単一チャネル脳波による客観評価を実施。',
    },
  },
  {
    id: 'yang-2026-bspc',
    putCode: '190016353',
    title:
      'Accurate blood pressure waveform decomposition and feature extraction using Ballistocardiogram mechanism',
    authors: [
      'Tianyi Yang',
      'Haihang Yuan',
      'Chiharu Shibata',
      'Jose Gomez-Tames',
      'Shao Ying Huang',
      'Wenwei Yu',
    ],
    venue: 'Biomedical Signal Processing and Control',
    publisher: 'Elsevier BV',
    type: 'journal',
    year: 2026,
    month: 2,
    volume: '112',
    pages: '108578',
    doi: '10.1016/j.bspc.2025.108578',
    oaUrl: 'https://doi.org/10.1016/j.bspc.2025.108578',
    featuredRank: 1,
    isFirstAuthor: true,
    topic: 'bcg',
    tags: ['BCG Mechanism', 'Blood Pressure', 'Waveform Decomposition'],
    highlight: {
      zh: '立足心冲击图（BCG）生物力学机理，实现高精度动脉血压波形分解与关键血流动力学特征提取，为日常无创血压监测奠定机理基础。',
      en: 'Leverages the biomechanical mechanism of Ballistocardiogram (BCG) to achieve accurate blood pressure waveform decomposition and hemodynamic feature extraction.',
      ja: '心弾動図（BCG）のバイオメカニクス機構に基づき、高精度な血圧波形分解と血行動態特徴抽出を実現した代表研究。',
    },
  },
  {
    id: 'shoji-2026-ismrm',
    putCode: '',
    title:
      'Optimizing Permanent Magnet Arrays for portable MRI based on Mixed Integer Linear Programming',
    authors: [
      'Ayano Shoji',
      'Junqi Yang',
      'Yosuke Akama',
      'Masashi Sekine',
      'Tianyi Yang',
      'Shao Ying Huang',
      'Wenwei Yu',
    ],
    venue:
      '2026 ISMRM-ISMRT Annual Meeting and Exhibition, Cape Town, South Africa',
    publisher: 'International Society for Magnetic Resonance in Medicine',
    type: 'conference',
    year: 2026,
    month: 5,
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'mrept',
    tags: ['ISMRM', 'Portable MRI', 'Poster', 'Program 470-06-115'],
    conferenceUrl: 'https://www.ismrm.org/26m/',
    highlight: {
      zh: '2026 年 5 月于南非开普敦 ISMRM 年会以海报发表（程序号 470-06-115）。',
      en: 'Traditional poster at the May 2026 ISMRM annual meeting in Cape Town (program 470-06-115).',
      ja: '2026年5月、ケープタウンのISMRM年次大会でポスター発表（プログラム番号 470-06-115）。',
    },
  },
  {
    id: 'xu-2025-jbmi',
    putCode: '',
    title: '一般化線形混合効果モデルに基づく脳波感情認識手法',
    authors: ['Youyan Xu', 'Tianyi Yang', 'Wenwei Yu'],
    venue: '第12回日本BMI研究会, Osaka, Japan',
    publisher: '日本BMI研究会',
    type: 'conference',
    year: 2025,
    month: 12,
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'digital-health',
    tags: ['EEG', 'GLMM', 'Poster'],
    highlight: {
      zh: '2025 年 12 月于日本大阪举行的日本 BMI 研究会海报发表。',
      en: 'Poster at the Japan BMI Workshop, Osaka, December 2025.',
      ja: '2025年12月、大阪で開催された日本BMI研究会のポスター発表。',
    },
  },
  {
    id: 'xu-2025-sice-le',
    putCode: '',
    title: '時系列パターン対応型CNNによるEEGの感情認識',
    authors: ['Youyan Xu', 'Tianyi Yang', 'Wenwei Yu'],
    venue: '計測自動制御学会ライフエンジニアリング部門シンポジウム2025, Chiba, Japan',
    publisher: '計測自動制御学会',
    type: 'conference',
    year: 2025,
    month: 9,
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'digital-health',
    tags: ['EEG', 'CNN', 'Oral'],
    conferenceUrl: 'https://www.sice.or.jp/org/le-symposium/2025/',
    highlight: {
      zh: '2025 年 9 月于日本千叶举行的该研讨会口头发表。',
      en: 'Oral presentation at the September 2025 symposium in Chiba.',
      ja: '2025年9月、千葉で開催された同シンポジウムの口頭発表。',
    },
  },
  {
    id: 'yuan-2024-lnns-radar',
    putCode: '191081931',
    title:
      'A Study on the Effect of Measurement Distance on the Accuracy of Millimeter-Wave Radar Sensing for Heartbeat Measurement',
    authors: ['Haihang Yuan', 'Yuxi Lu', 'Tianyi Yang', 'Wenwei Yu'],
    venue: 'Lecture Notes in Networks and Systems',
    publisher: 'Springer Nature Switzerland',
    type: 'conference',
    year: 2024,
    pages: '561–572',
    doi: '10.1007/978-3-031-44851-5_43',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'radar',
    tags: ['mmWave Radar', 'Measurement Distance', 'Heartbeat'],
    highlight: {
      zh: '系统分析测量距离变化对毫米波雷达非接触心跳检测精度的影响规律。',
      en: 'Investigates the effect of measurement distance on heartbeat detection accuracy in millimeter-wave radar sensing.',
      ja: 'ミリ波レーダによる心拍計測精度に対する計測距離の影響を体系的に解析。',
    },
  },
  {
    id: 'yang-2024-lnns-bcg',
    putCode: '166288177',
    title: 'Evaluation of Ballistocardiogram Based on Short-Time Energy and Dynamic Time Warping',
    authors: ['Tianyi Yang', 'Haihang Yuan', 'Zhongchao Zhou', 'Wenwei Yu'],
    venue: 'Lecture Notes in Networks and Systems',
    publisher: 'Springer Nature Switzerland',
    type: 'conference',
    year: 2024,
    pages: '333–346',
    doi: '10.1007/978-3-031-44981-9_28',
    featuredRank: null,
    isFirstAuthor: true,
    topic: 'bcg',
    tags: ['BCG', 'Short-Time Energy', 'DTW'],
    highlight: {
      zh: '结合短时能量与动态时间规整（DTW）建立心冲击图（BCG）信号质量与形态一致性评估方法。',
      en: 'Proposes a BCG waveform evaluation methodology combining Short-Time Energy and Dynamic Time Warping (DTW).',
      ja: '短時間エネルギーと動的時間伸縮法（DTW）を組み合わせたBCG波形評価手法を提案。',
    },
  },
  {
    id: 'yuan-2024-bmc-psychiatry',
    putCode: '191082019',
    title:
      'Modeling and mobile home monitoring of behavioral and psychological symptoms of dementia (BPSD)',
    authors: [
      'Haihang Yuan',
      'Tianyi Yang',
      'Qiaolian Xie',
      'Guilhem Lledos',
      'Wen-Huei Chou',
      'Wenwei Yu',
    ],
    venue: 'BMC Psychiatry',
    publisher: 'Springer Science and Business Media LLC',
    type: 'journal',
    year: 2024,
    month: 3,
    volume: '24',
    issue: '1',
    pages: '197',
    doi: '10.1186/s12888-024-05579-5',
    oaUrl: 'https://doi.org/10.1186/s12888-024-05579-5',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'digital-health',
    tags: ['BPSD', 'Mobile Health', 'Home Monitoring'],
    highlight: {
      zh: '构建面向痴呆症行为与心理症状（BPSD）的居家移动监测建模框架，支持日常照护决策。',
      en: 'Develops a modeling and mobile home monitoring framework for behavioral and psychological symptoms of dementia (BPSD).',
      ja: '認知症の行動・心理症状（BPSD）に対する在宅モバイルモニタリングのモデリング基盤を構築。',
    },
  },
  {
    id: 'yang-2024-digital-health',
    putCode: '166994768',
    title: 'Solving variability: Accurately extracting feature components from ballistocardiograms',
    authors: [
      'Tianyi Yang',
      'Haihang Yuan',
      'Junqi Yang',
      'Zhongchao Zhou',
      'Masayuki Abe',
      'Yoshitake Nakayama',
      'Shao Ying Huang',
      'Wenwei Yu',
    ],
    venue: 'DIGITAL HEALTH',
    publisher: 'SAGE Publications',
    type: 'journal',
    year: 2024,
    month: 1,
    volume: '10',
    pages: '20552076241277746',
    doi: '10.1177/20552076241277746',
    oaUrl: 'https://doi.org/10.1177/20552076241277746',
    featuredRank: 2,
    isFirstAuthor: true,
    topic: 'bcg',
    tags: ['BCG Variability', 'Feature Extraction', 'H-I-J-K-L'],
    highlight: {
      zh: '直面心冲击图跨个体与姿态显著变异性挑战，提出高鲁棒性特征成分精准提取方法，大幅提升无创心脏力学监测可用性。',
      en: 'Tackles inter-subject and morphological variability in BCG waveforms to accurately extract core physiological feature components.',
      ja: '心弾動図（BCG）の個体差・姿勢変動による波形ばらつきを克服し、生理的特徴成分を高精度に抽出する手法を確立。',
    },
  },
  {
    id: 'qin-2023-ursi',
    putCode: '191082224',
    title:
      'Is Laplacian indispensable to Magnetic Resonance Electrical Property Tomography (MREPT)- An analysis from the perspective of Reconstruction Error Compensation Neural Networks',
    authors: [
      'Ruian Qin',
      'Adan Jafet Garcia Inda',
      'Zhongchao Zhou',
      'Yukihiro Enomoto',
      'Tianyi Yang',
      'Nevrez İmamoğlu',
      'Jose Gomez-Tames',
      'Shaoying Huang',
      'Wenwei Yu',
    ],
    venue:
      '2023 XXXVth General Assembly and Scientific Symposium of the International Union of Radio Science (URSI GASS)',
    publisher: 'IEEE',
    type: 'conference',
    year: 2023,
    month: 8,
    pages: '1–4',
    doi: '10.23919/ursigass57860.2023.10265641',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'mrept',
    tags: ['MREPT', 'REC-NN', 'Laplacian'],
    highlight: {
      zh: '从重建误差补偿神经网络视角探讨拉普拉斯算子在 MREPT 电特性重建中的必要性。',
      en: 'Analyzes the role of Laplacian operators in MREPT from the perspective of Reconstruction Error Compensation Neural Networks.',
      ja: '再構成誤差補償ニューラルネットワークの観点からMREPTにおけるラプラシアン演算の役割を検証。',
    },
  },
  {
    id: 'qin-2023-embc',
    putCode: '191082211',
    title:
      'REC-NN: A reconstruction error compensation neural network for Magnetic Resonance Electrical Property Tomography (MREPT)',
    authors: [
      'Ruian Qin',
      'Adan Jafet Garcia Inda',
      'Zhongchao Zhou',
      'Yukihiro Enomoto',
      'Tianyi Yang',
      'Nevrez İmamoğlu',
      'Jose Gomez-Tames',
      'Shaoying Huang',
      'Wenwei Yu',
    ],
    venue:
      '2023 45th Annual International Conference of the IEEE Engineering in Medicine & Biology Society (EMBC)',
    publisher: 'IEEE',
    type: 'conference',
    year: 2023,
    month: 7,
    pages: '1–4',
    doi: '10.1109/embc40787.2023.10340423',
    oaUrl: 'https://ieeexplore.ieee.org/document/10340423',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'mrept',
    tags: ['MREPT', 'REC-NN', 'IEEE EMBC'],
    highlight: {
      zh: '提出面向 MREPT 的重建误差补偿神经网络 REC-NN，有效抑制数值求导引起的边界与噪声伪影。',
      en: 'Presents REC-NN, a reconstruction error compensation neural network reducing boundary and noise artifacts in MREPT.',
      ja: 'MREPTの境界・ノイズ誤差を補償する再構成誤差補償ニューラルネットワークREC-NNを提案。',
    },
  },
  {
    id: 'garcia-inda-2022-diagnostics',
    putCode: '191082161',
    title:
      'Physics Informed Neural Networks (PINN) for Low Snr Magnetic Resonance Electrical Properties Tomography (MREPT)',
    authors: [
      'Adan Jafet Garcia Inda',
      'Shao Ying Huang',
      'Nevrez İmamoğlu',
      'Ruian Qin',
      'Tianyi Yang',
      'Tiao Chen',
      'Zilong Yuan',
      'Wenwei Yu',
    ],
    venue: 'Diagnostics',
    publisher: 'MDPI AG',
    type: 'journal',
    year: 2022,
    month: 10,
    volume: '12',
    issue: '11',
    pages: '2627',
    doi: '10.3390/diagnostics12112627',
    oaUrl: 'https://www.mdpi.com/2075-4418/12/11/2627',
    featuredRank: null,
    isFirstAuthor: false,
    topic: 'mrept',
    tags: ['PINN', 'MREPT', 'Low SNR'],
    highlight: {
      zh: '将物理信息神经网络（PINN）引入低信噪比 MREPT，实现兼具物理约束与抗噪能力的电导率重建。',
      en: 'Applies Physics-Informed Neural Networks (PINN) to low-SNR Magnetic Resonance Electrical Properties Tomography.',
      ja: '低SNR環境下のMREPTに物理情報ニューラルネットワーク（PINN）を導入し、高精度な電気特性再構成を達成。',
    },
  },
];

export const FEATURED_PUBLICATIONS = PUBLICATIONS.filter(
  (p): p is Publication & { featuredRank: 1 | 2 } => p.featuredRank !== null
).sort((a, b) => a.featuredRank - b.featuredRank);

const CV_EXTRA_REPRESENTATIVE_IDS = ['yuan-2026-measurement', 'yuan-2024-bmc-psychiatry'] as const;

/** Starred works first, then the two additional CV representative papers. Homepage list is unchanged. */
export const CV_REPRESENTATIVE_PUBLICATIONS: Publication[] = [
  ...FEATURED_PUBLICATIONS,
  ...CV_EXTRA_REPRESENTATIVE_IDS.map((id) => {
    const pub = PUBLICATIONS.find((item) => item.id === id);
    if (!pub) throw new Error(`Missing CV representative publication: ${id}`);
    return pub;
  }).filter((pub) => !FEATURED_PUBLICATIONS.some((featured) => featured.id === pub.id)),
];

export const CV_OTHER_PEER_REVIEWED_COUNT =
  PUBLICATIONS.length - CV_REPRESENTATIVE_PUBLICATIONS.length;

export function isOwnerAuthor(name: string): boolean {
  const normalized = name.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  return (
    normalized === 'tianyi yang' ||
    normalized === 'tian-yi yang' ||
    normalized === 't yang' ||
    normalized === 'tian yi yang'
  );
}

export function formatBiblio(pub: Publication): string {
  const parts: string[] = [];
  if (pub.volume) {
    parts.push(pub.issue ? `Vol. ${pub.volume}(${pub.issue})` : `Vol. ${pub.volume}`);
  }
  if (pub.pages) {
    parts.push(pub.pages.includes('–') || pub.pages.includes('-') ? `pp. ${pub.pages}` : pub.pages);
  }
  return parts.join(', ');
}

export function generateBibtex(pub: Publication): string {
  const firstSurname = (pub.authors[0]?.split(/\s+/).pop() || 'author')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const venueSlug = pub.venue
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const key = `${firstSurname}${pub.year}${venueSlug}`;
  const entryType = pub.type === 'conference' ? 'inproceedings' : 'article';
  const venueField = pub.type === 'conference' ? 'booktitle' : 'journal';
  const authorLine = pub.authors.join(' and ');

  const lines = [
    `@${entryType}{${key},`,
    `  title     = {${pub.title}},`,
    `  author    = {${authorLine}},`,
    `  ${venueField.padEnd(9)} = {${pub.venue}},`,
    `  year      = {${pub.year}},`,
  ];

  if (pub.month) {
    lines.push(`  month     = {${String(pub.month).padStart(2, '0')}},`);
  }
  if (pub.volume) {
    lines.push(`  volume    = {${pub.volume}},`);
  }
  if (pub.issue) {
    lines.push(`  number    = {${pub.issue}},`);
  }
  if (pub.pages) {
    lines.push(`  pages     = {${pub.pages.replace('–', '--')}},`);
  }
  lines.push(`  publisher = {${pub.publisher}},`);
  lines.push(`  doi       = {${pub.doi}}`);
  lines.push('}');

  return lines.join('\n');
}
