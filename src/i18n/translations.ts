import type { Locale } from '../types';

export interface UiDictionary {
  metaTitle: string;
  nav: {
    monitor: string;
    about: string;
    featured: string;
    publications: string;
    timeline: string;
    contact: string;
    cv: string;
    backHome: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  hero: {
    liveBadge: string;
    pausedBadge: string;
    channelBcg: string;
    channelBp: string;
    sweepSpeed: string;
    gainLabel: string;
    metricHr: string;
    metricBp: string;
    metricSbp: string;
    metricDbp: string;
    metricJj: string;
    metricSqi: string;
    metricPubs: string;
    ctrlFreeze: string;
    ctrlResume: string;
    ctrlReplay: string;
    ctrlMarkersOn: string;
    ctrlMarkersOff: string;
    ctrlDualCh: string;
    ctrlSingleCh: string;
    ctaFeatured: string;
    ctaCv: string;
    ctaPublications: string;
    bcgCaption: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    focusTitle: string;
  };
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    starBadge: string;
    firstAuthorBadge: string;
    viewDoi: string;
    copyBibtex: string;
    copiedBibtex: string;
  };
  publications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterFeatured: string;
    filterFirstAuthor: string;
    filterJournal: string;
    filterConference: string;
    topicBcg: string;
    topicRadar: string;
    topicDigitalHealth: string;
    topicMrept: string;
    typeJournal: string;
    typeConference: string;
    countSuffix: string;
    emptyState: string;
    showBibtex: string;
    hideBibtex: string;
    copyBibtex: string;
    copied: string;
    doiLink: string;
    starShort: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    employmentTag: string;
    educationTag: string;
    visitLink: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    emailCopied: string;
    sendEmail: string;
    viewCv: string;
    footerNote: string;
  };
  cv: {
    eyebrow: string;
    title: string;
    printPdf: string;
    backHome: string;
    sectionBio: string;
    sectionEmployment: string;
    sectionEducation: string;
    sectionResearch: string;
    sectionSkills: string;
    skillsLine: string;
    sectionFeatured: string;
    otherPeerReviewed: string;
    sectionJournals: string;
    sectionConferences: string;
    sectionLinks: string;
    footerLine: string;
  };
}

export const TRANSLATIONS: Record<Locale, UiDictionary> = {
  zh: {
    metaTitle: '杨天羿 | 心冲击图（BCG）与生物医学工程',
    nav: {
      monitor: 'BCG',
      about: '简介',
      featured: '星标代表作',
      publications: '论文',
      timeline: '履历',
      contact: '联系',
      cv: '简历 CV',
      backHome: '返回主页',
    },
    theme: {
      toLight: '切换至学术浅色模式',
      toDark: '切换至监护仪深色模式',
    },
    hero: {
      liveBadge: 'LIVE · 实时监测',
      pausedBadge: 'FROZEN · 已冻结',
      channelBcg: 'CH-01  BCG · 心冲击图 (250 Hz)',
      channelBp: 'CH-02  BPWD · 血压波形分解',
      sweepSpeed: '25 mm/s',
      gainLabel: '250 Hz',
      metricHr: '心率 HR',
      metricBp: '血压推算',
      metricSbp: 'SBP',
      metricDbp: 'DBP',
      metricJj: 'J-J 间期',
      metricSqi: '信号质量 SQI',
      metricPubs: '发表论文',
      ctrlFreeze: '冻结波形',
      ctrlResume: '恢复扫描',
      ctrlReplay: '重播扫描',
      ctrlMarkersOn: 'H-I-J-K-L 标注',
      ctrlMarkersOff: 'H-I-J-K-L 标注',
      ctrlDualCh: '双通道 HUD',
      ctrlSingleCh: '单通道 BCG',
      ctaFeatured: '浏览星标代表作',
      ctaCv: '查看独立简历 CV',
      ctaPublications: '全部论文',
      bcgCaption: '实测 250 Hz 去噪 BCG（H-I-J-K-L）· BPWD 收缩峰同步对齐 K 波',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: '个人简介与研究方向',
      subtitle: '面向日常健康场景的无创心血管生理传感、信号分析与智能医工系统',
      focusTitle: '核心研究通道',
    },
    featured: {
      eyebrow: '02 / FEATURED RESEARCH',
      title: '星标代表作',
      subtitle: '聚焦心冲击图（BCG）生物力学机理、特征提取与无创血压波形分解的第一作者核心成果',
      starBadge: '星标代表作',
      firstAuthorBadge: '第一作者',
      viewDoi: 'DOI',
      copyBibtex: '复制 BibTeX',
      copiedBibtex: '已复制 BibTeX',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: '完整学术论文',
      subtitle: '共收录 15 篇同行评审期刊与学术会议论文。有 DOI 或会议网站的题名可打开对应页面',
      searchPlaceholder: '搜索标题、作者、期刊或关键词...',
      filterAll: '全部',
      filterFeatured: '星标',
      filterFirstAuthor: '第一作者',
      filterJournal: '期刊',
      filterConference: '会议',
      topicBcg: 'BCG',
      topicRadar: '毫米波雷达',
      topicDigitalHealth: '老年认知',
      topicMrept: 'MRI 和 MREPT',
      typeJournal: '期刊论文',
      typeConference: '会议论文',
      countSuffix: '篇结果',
      emptyState: '没有找到匹配的论文，请尝试调整筛选条件。',
      showBibtex: 'BibTeX',
      hideBibtex: '收起 BibTeX',
      copyBibtex: '复制 BibTeX',
      copied: '已复制',
      doiLink: 'DOI',
      starShort: '星标',
    },
    timeline: {
      eyebrow: '04 / ACADEMIC JOURNEY',
      title: '工作履历与教育背景',
      subtitle: '从南开中学出发，历经东南大学与千叶大学医工学研究轨迹',
      employmentTag: '科研职务',
      educationTag: '教育经历',
      visitLink: '访问机构页面',
    },
    contact: {
      eyebrow: '05 / CONNECT',
      title: '学术交流与联系',
      subtitle: '欢迎就心冲击图（BCG）、日常心血管监护设备及跨学科医工合作来信交流。',
      copyEmail: '复制邮箱',
      emailCopied: '邮箱已复制',
      sendEmail: '发送邮件',
      viewCv: '打开独立简历页',
      footerNote: '心冲击图（BCG）与日常心血管监护 · 个人学术主页',
    },
    cv: {
      eyebrow: 'CURRICULUM VITAE',
      title: '个人学术简历',
      printPdf: '打印 / 导出 PDF',
      backHome: '返回学术主页',
      sectionBio: '研究愿景',
      sectionEmployment: '工作经历',
      sectionEducation: '教育背景',
      sectionResearch: '研究方向',
      sectionSkills: '技能',
      skillsLine: '语言：中英日；数据分析、信号处理、嵌入式开发、PCB 开发',
      sectionFeatured: '代表作',
      otherPeerReviewed: '等 {n} 篇经过同行评议的论文',
      sectionJournals: '同行评审期刊论文',
      sectionConferences: '国际学术会议论文',
      sectionLinks: '学术平台与联系',
      footerLine: '杨天羿 · 个人学术简历',
    },
  },
  en: {
    metaTitle: 'Tianyi Yang | Ballistocardiogram & Biomedical Engineering',
    nav: {
      monitor: 'BCG',
      about: 'About',
      featured: 'Featured',
      publications: 'Publications',
      timeline: 'Timeline',
      contact: 'Contact',
      cv: 'CV',
      backHome: 'Home',
    },
    theme: {
      toLight: 'Switch to Clinical Light theme',
      toDark: 'Switch to Telemetry Dark theme',
    },
    hero: {
      liveBadge: 'LIVE · TELEMETRY',
      pausedBadge: 'FROZEN',
      channelBcg: 'CH-01  BCG · BALLISTOCARDIOGRAM (250 Hz)',
      channelBp: 'CH-02  BPWD · BLOOD PRESSURE WAVEFORM DECOMP.',
      sweepSpeed: '25 mm/s',
      gainLabel: '250 Hz',
      metricHr: 'HEART RATE',
      metricBp: 'BP ESTIMATION',
      metricSbp: 'SBP',
      metricDbp: 'DBP',
      metricJj: 'J-J INT',
      metricSqi: 'SQI',
      metricPubs: 'PUBLICATIONS',
      ctrlFreeze: 'Freeze',
      ctrlResume: 'Resume',
      ctrlReplay: 'Replay',
      ctrlMarkersOn: 'H-I-J-K-L Markers',
      ctrlMarkersOff: 'H-I-J-K-L Markers',
      ctrlDualCh: 'Dual CH',
      ctrlSingleCh: 'Single CH',
      ctaFeatured: 'Featured Publications',
      ctaCv: 'Standalone CV',
      ctaPublications: 'All Papers',
      bcgCaption: 'Real 250 Hz denoised BCG (H-I-J-K-L) · BPWD systolic peak aligned to K-wave',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: 'About & Research Focus',
      subtitle:
        'Non-invasive cardiovascular sensing, physiological signal analysis, and everyday biomedical monitoring systems',
      focusTitle: 'Research Channels',
    },
    featured: {
      eyebrow: '02 / FEATURED RESEARCH',
      title: 'Featured Publications',
      subtitle:
        'Core first-author contributions on Ballistocardiogram mechanisms, feature extraction, and blood pressure waveform decomposition',
      starBadge: 'Featured',
      firstAuthorBadge: 'First Author',
      viewDoi: 'DOI',
      copyBibtex: 'Copy BibTeX',
      copiedBibtex: 'BibTeX Copied',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: 'Full Publications',
      subtitle: '15 peer-reviewed journal and conference papers. Titles with a DOI or conference site open that page',
      searchPlaceholder: 'Filter by title, author, venue, or keyword...',
      filterAll: 'All',
      filterFeatured: 'Starred',
      filterFirstAuthor: 'First Author',
      filterJournal: 'Journal',
      filterConference: 'Conference',
      topicBcg: 'BCG',
      topicRadar: 'mmWave Radar',
      topicDigitalHealth: 'Dementia Care',
      topicMrept: 'MRI and MREPT',
      typeJournal: 'Journal',
      typeConference: 'Conference',
      countSuffix: 'works',
      emptyState: 'No matching publications found. Try clearing your filter or search query.',
      showBibtex: 'BibTeX',
      hideBibtex: 'Hide BibTeX',
      copyBibtex: 'Copy BibTeX',
      copied: 'Copied',
      doiLink: 'DOI',
      starShort: 'Featured',
    },
    timeline: {
      eyebrow: '04 / ACADEMIC JOURNEY',
      title: 'Experience & Education',
      subtitle: 'Academic trajectory from Nankai High School to Southeast University and Chiba University',
      employmentTag: 'Employment',
      educationTag: 'Education',
      visitLink: 'Institution page',
    },
    contact: {
      eyebrow: '05 / CONNECT',
      title: 'Get in Touch',
      subtitle:
        'Open to collaborations and discussions on Ballistocardiogram (BCG), everyday cardiovascular monitoring devices, and biomedical signal processing.',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      sendEmail: 'Email Me',
      viewCv: 'Open Standalone CV',
      footerNote: 'Ballistocardiogram & Everyday Cardiovascular Monitoring · Academic Homepage',
    },
    cv: {
      eyebrow: 'CURRICULUM VITAE',
      title: 'Curriculum Vitae',
      printPdf: 'Print / Save PDF',
      backHome: 'Back to Homepage',
      sectionBio: 'Research Statement',
      sectionEmployment: 'Employment',
      sectionEducation: 'Education',
      sectionResearch: 'Research Focus',
      sectionSkills: 'Skills',
      skillsLine:
        'Languages: Chinese, English, Japanese; data analysis, signal processing, embedded development, PCB design',
      sectionFeatured: 'Representative works',
      otherPeerReviewed: 'and {n} other peer-reviewed papers',
      sectionJournals: 'Peer-Reviewed Journal Articles',
      sectionConferences: 'International Conference Proceedings',
      sectionLinks: 'Academic Profiles & Contact',
      footerLine: 'Tianyi Yang · Curriculum Vitae',
    },
  },
  ja: {
    metaTitle: '楊 天羿 (YANG Tianyi) | 心弾動図（BCG）・生体医工学',
    nav: {
      monitor: 'BCG',
      about: '概要',
      featured: '主要論文',
      publications: '論文一覧',
      timeline: '経歴',
      contact: '連絡先',
      cv: '履歴書 CV',
      backHome: 'ホームへ',
    },
    theme: {
      toLight: 'ライトテーマへ切替',
      toDark: 'ダークモニタテーマへ切替',
    },
    hero: {
      liveBadge: 'LIVE · 計測中',
      pausedBadge: 'FROZEN · 一時停止',
      channelBcg: 'CH-01  BCG · 心弾動図 (250 Hz)',
      channelBp: 'CH-02  BPWD · 血圧波形分解',
      sweepSpeed: '25 mm/s',
      gainLabel: '250 Hz',
      metricHr: '心拍数 HR',
      metricBp: '血圧推定',
      metricSbp: 'SBP',
      metricDbp: 'DBP',
      metricJj: 'J-J 間隔',
      metricSqi: '信号品質 SQI',
      metricPubs: '発表論文',
      ctrlFreeze: '一時停止',
      ctrlResume: '再開',
      ctrlReplay: '再スキャン',
      ctrlMarkersOn: 'H-I-J-K-L 標示',
      ctrlMarkersOff: 'H-I-J-K-L 標示',
      ctrlDualCh: '2ch HUD',
      ctrlSingleCh: '1ch BCG',
      ctaFeatured: '主要論文を見る',
      ctaCv: '履歴書 CV ページ',
      ctaPublications: '論文一覧',
      bcgCaption: '実測 250 Hz デノイズ BCG（H-I-J-K-L）・BPWD 収縮期ピークは K 波と同期',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: 'プロフィール・研究領域',
      subtitle: '日常生活に溶け込む非侵襲心血管モニタリング・生体信号解析・医工学システム研究',
      focusTitle: '主な研究チャネル',
    },
    featured: {
      eyebrow: '02 / FEATURED RESEARCH',
      title: '主要論文',
      subtitle: '筆頭著者による心弾動図（BCG）メカニズム・特徴抽出・血圧波形分解（BPWD）の中核研究',
      starBadge: '主要論文',
      firstAuthorBadge: '筆頭著者',
      viewDoi: 'DOI',
      copyBibtex: 'BibTeX をコピー',
      copiedBibtex: 'コピーしました',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: '学術論文一覧',
      subtitle: '査読付き学術誌および学会論文 全 15 編。DOI または学会サイトのある題名から対応ページへ移動できます',
      searchPlaceholder: 'タイトル・著者・論文誌・キーワードで検索...',
      filterAll: 'すべて',
      filterFeatured: '主要論文',
      filterFirstAuthor: '筆頭著者',
      filterJournal: '学術誌',
      filterConference: '国際会議',
      topicBcg: 'BCG',
      topicRadar: 'ミリ波レーダ',
      topicDigitalHealth: '認知症ケア',
      topicMrept: 'MRI と MREPT',
      typeJournal: '学術誌論文',
      typeConference: '国際会議',
      countSuffix: '件',
      emptyState: '条件に一致する論文が見つかりませんでした。',
      showBibtex: 'BibTeX',
      hideBibtex: '閉じる',
      copyBibtex: 'BibTeX をコピー',
      copied: 'コピー済',
      doiLink: 'DOI',
      starShort: '主要',
    },
    timeline: {
      eyebrow: '04 / ACADEMIC JOURNEY',
      title: '職歴・学歴',
      subtitle: '南開中学から東南大学、千葉大学へと続く生体医工学の研究キャリア',
      employmentTag: '職歴',
      educationTag: '学歴',
      visitLink: '機関ページを見る',
    },
    contact: {
      eyebrow: '05 / CONNECT',
      title: 'お問い合わせ・リンク',
      subtitle:
        '心弾動図（BCG）や日常心血管モニタリングデバイス、共同研究のご相談などお気軽にご連絡ください。',
      copyEmail: 'アドレスをコピー',
      emailCopied: 'コピーしました',
      sendEmail: 'メールを送る',
      viewCv: '履歴書 CV ページを開く',
      footerNote: '心弾動図（BCG）・日常心血管モニタリング研究ホームページ',
    },
    cv: {
      eyebrow: 'CURRICULUM VITAE',
      title: '学術履歴書（Curriculum Vitae）',
      printPdf: '印刷 / PDF 保存',
      backHome: 'ホームページに戻る',
      sectionBio: '研究概要',
      sectionEmployment: '職歴',
      sectionEducation: '学歴',
      sectionResearch: '研究領域',
      sectionSkills: 'スキル',
      skillsLine: '言語：中・英・日；データ分析、信号処理、組込み開発、PCB設計',
      sectionFeatured: '代表論文',
      otherPeerReviewed: 'ほか査読付き論文 {n} 篇',
      sectionJournals: '査読付き学術誌論文',
      sectionConferences: '国際会議プロシーディングス',
      sectionLinks: '学術リンク・連絡先',
      footerLine: '楊 天羿 (YANG Tianyi) · 学術履歴書',
    },
  },
};
