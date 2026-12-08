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
    staticBadge: string;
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
    reducedMotionHint: string;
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
    orcidStarBadge: string;
    firstAuthorBadge: string;
    viewDoi: string;
    openAccess: string;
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
    topicMrept: string;
    topicDigitalHealth: string;
    typeJournal: string;
    typeConference: string;
    countSuffix: string;
    emptyState: string;
    showBibtex: string;
    hideBibtex: string;
    copyBibtex: string;
    copied: string;
    doiLink: string;
    oaLink: string;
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
    sectionFeatured: string;
    sectionJournals: string;
    sectionConferences: string;
    sectionLinks: string;
    lastSynced: string;
  };
}

export const TRANSLATIONS: Record<Locale, UiDictionary> = {
  zh: {
    metaTitle: '杨天羿 | 心冲击图（BCG）与生物医学工程',
    nav: {
      monitor: 'BCG',
      about: '简介',
      featured: '星标研究',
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
      staticBadge: 'STATIC · 静态视图',
      channelBcg: 'CH-01  BCG · 心冲击图',
      channelBp: 'CH-02  BP DECOMP · 血压波形分解',
      sweepSpeed: '25 mm/s',
      gainLabel: '1.0 mV/div',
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
      ctaFeatured: '浏览星标研究',
      ctaCv: '查看独立简历 CV',
      ctaPublications: '全部论文',
      bcgCaption: '生理级 G-H-I-J-K-L-M-N 心冲击图合成波形 · 实时 J 峰同步',
      reducedMotionHint: '已遵循系统减弱动态偏好，展示静态高精 BCG 波形',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: '个人简介与研究方向',
      subtitle: '面向日常健康场景的无创心血管生理传感、信号分解与智能医工系统',
      focusTitle: '核心研究通道',
    },
    featured: {
      eyebrow: '02 / ORCID STARRED RESEARCH',
      title: 'ORCID 星标代表作',
      subtitle: '直接同步自 ORCID 星标置顶成果，聚焦心冲击图（BCG）机理与特征提取核心工作',
      orcidStarBadge: 'ORCID 星标代表作',
      firstAuthorBadge: '第一作者',
      viewDoi: '查看 DOI',
      openAccess: '开放获取',
      copyBibtex: '复制 BibTeX',
      copiedBibtex: '已复制 BibTeX',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: '完整学术论文',
      subtitle: '共收录 11 篇经 ORCID 与 DOI 交叉核验的期刊与国际会议论文',
      searchPlaceholder: '搜索标题、作者、期刊或关键词...',
      filterAll: '全部',
      filterFeatured: '星标',
      filterFirstAuthor: '第一作者',
      filterJournal: '期刊',
      filterConference: '会议',
      topicBcg: 'BCG',
      topicRadar: '毫米波雷达',
      topicMrept: 'MREPT',
      topicDigitalHealth: '数字健康',
      typeJournal: '期刊论文',
      typeConference: '会议论文',
      countSuffix: '篇结果',
      emptyState: '没有找到匹配的论文，请尝试调整筛选条件。',
      showBibtex: 'BibTeX',
      hideBibtex: '收起 BibTeX',
      copyBibtex: '复制引用',
      copied: '已复制',
      doiLink: 'DOI',
      oaLink: '原文链接',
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
      footerNote: '数据源自 ORCID (0000-0002-0711-919X) · 心冲击图监护主题学术主页',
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
      sectionFeatured: 'ORCID 星标代表作',
      sectionJournals: '同行评审期刊论文',
      sectionConferences: '国际学术会议论文',
      sectionLinks: '学术平台与联系',
      lastSynced: 'ORCID 数据核验日期：2026-12',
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
      staticBadge: 'STATIC TRACE',
      channelBcg: 'CH-01  BCG · BALLISTOCARDIOGRAM',
      channelBp: 'CH-02  BP DECOMP · HEMODYNAMIC',
      sweepSpeed: '25 mm/s',
      gainLabel: '1.0 mV/div',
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
      ctaFeatured: 'Featured Research',
      ctaCv: 'Standalone CV',
      ctaPublications: 'All Papers',
      bcgCaption: 'Physiological G-H-I-J-K-L-M-N Ballistocardiogram synthesis · live J-peak sync',
      reducedMotionHint: 'Reduced-motion preference detected — rendering static high-precision BCG trace',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: 'About & Research Focus',
      subtitle:
        'Non-invasive cardiovascular sensing, physiological signal decomposition, and everyday biomedical monitoring systems',
      focusTitle: 'Research Channels',
    },
    featured: {
      eyebrow: '02 / ORCID STARRED RESEARCH',
      title: 'Featured Research',
      subtitle:
        'Highlighted directly from ORCID starred works — core first-author contributions on Ballistocardiogram mechanisms and feature extraction',
      orcidStarBadge: 'ORCID Featured',
      firstAuthorBadge: 'First Author',
      viewDoi: 'DOI',
      openAccess: 'Open Access',
      copyBibtex: 'Copy BibTeX',
      copiedBibtex: 'BibTeX Copied',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: 'Full Publications',
      subtitle: '11 peer-reviewed journal articles and international conference papers verified via ORCID & DOI',
      searchPlaceholder: 'Filter by title, author, venue, or keyword...',
      filterAll: 'All',
      filterFeatured: 'Starred',
      filterFirstAuthor: 'First Author',
      filterJournal: 'Journal',
      filterConference: 'Conference',
      topicBcg: 'BCG',
      topicRadar: 'mmWave Radar',
      topicMrept: 'MREPT',
      topicDigitalHealth: 'Digital Health',
      typeJournal: 'Journal',
      typeConference: 'Conference',
      countSuffix: 'works',
      emptyState: 'No matching publications found. Try clearing your filter or search query.',
      showBibtex: 'BibTeX',
      hideBibtex: 'Hide BibTeX',
      copyBibtex: 'Copy',
      copied: 'Copied',
      doiLink: 'DOI',
      oaLink: 'Full Text',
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
      footerNote: 'Verified via ORCID (0000-0002-0711-919X) · Biomedical Telemetry Academic Homepage',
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
      sectionFeatured: 'ORCID Starred Publications',
      sectionJournals: 'Peer-Reviewed Journal Articles',
      sectionConferences: 'International Conference Proceedings',
      sectionLinks: 'Academic Profiles & Contact',
      lastSynced: 'ORCID verified: Dec 2026',
    },
  },
  ja: {
    metaTitle: '楊 天羿 (YANG Tianyi) | 心弾動図（BCG）・生体医工学',
    nav: {
      monitor: 'BCG',
      about: '概要',
      featured: '代表論文',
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
      staticBadge: 'STATIC · 静止表示',
      channelBcg: 'CH-01  BCG · 心弾動図',
      channelBp: 'CH-02  BP DECOMP · 血圧波形分解',
      sweepSpeed: '25 mm/s',
      gainLabel: '1.0 mV/div',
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
      ctaFeatured: '代表研究を見る',
      ctaCv: '履歴書 CV ページ',
      ctaPublications: '論文一覧',
      bcgCaption: '生理モデルに基づく G-H-I-J-K-L-M-N 心弾動図波形・J波同期モニタリング',
      reducedMotionHint: '視覚効果の低減設定に基づき、静止BCG波形を表示しています',
    },
    about: {
      eyebrow: '01 / PROFILE & RESEARCH',
      title: 'プロフィール・研究領域',
      subtitle: '日常生活に溶け込む非侵襲心血管モニタリング・生体信号分解・医工学システム研究',
      focusTitle: '主な研究チャネル',
    },
    featured: {
      eyebrow: '02 / ORCID STARRED RESEARCH',
      title: 'ORCID 代表論文',
      subtitle: 'ORCID にてハイライト登録された筆頭著者による心弾動図（BCG）中核研究',
      orcidStarBadge: 'ORCID 代表論文',
      firstAuthorBadge: '筆頭著者',
      viewDoi: 'DOI を見る',
      openAccess: 'オープンアクセス',
      copyBibtex: 'BibTeX をコピー',
      copiedBibtex: 'コピーしました',
    },
    publications: {
      eyebrow: '03 / FULL PUBLICATIONS',
      title: '学術論文一覧',
      subtitle: 'ORCID および DOI により照合済みの学術論文・国際会議論文 全 11 編',
      searchPlaceholder: 'タイトル・著者・論文誌・キーワードで検索...',
      filterAll: 'すべて',
      filterFeatured: '代表論文',
      filterFirstAuthor: '筆頭著者',
      filterJournal: '学術誌',
      filterConference: '国際会議',
      topicBcg: 'BCG',
      topicRadar: 'ミリ波レーダ',
      topicMrept: 'MREPT',
      topicDigitalHealth: 'デジタルヘルス',
      typeJournal: '学術誌論文',
      typeConference: '国際会議',
      countSuffix: '件',
      emptyState: '条件に一致する論文が見つかりませんでした。',
      showBibtex: 'BibTeX',
      hideBibtex: '閉じる',
      copyBibtex: 'コピー',
      copied: 'コピー済',
      doiLink: 'DOI',
      oaLink: '論文ページ',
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
      footerNote: 'ORCID (0000-0002-0711-919X) 照合済み・生体医工学アカデミックホームページ',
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
      sectionFeatured: 'ORCID 代表論文',
      sectionJournals: '査読付き学術誌論文',
      sectionConferences: '国際会議プロシーディングス',
      sectionLinks: '学術リンク・連絡先',
      lastSynced: 'ORCID 照合済：2026年12月',
    },
  },
};
