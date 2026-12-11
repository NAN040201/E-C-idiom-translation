const state = {
  corpus: null,
  query: "",
  selectedIdiom: null,
  selectedEquivalent: "",
  activeView: "search",
  language: "en",
  theme: "yellow",
  displayMode: "standard",
  searchResults: [],
  analyticsTool: "grid",
  semanticCategories: null,
  idiomStructures: null,
  sunburstData: null,
  sunburstItems: null,
  sunburstMode: "all",
  sunburstChartInstance: null,
};

const preferenceStorageKey = "easy-as-idiom-preferences";
const supportedLanguages = new Set(["en", "zh-CN", "zh-TW"]);
const supportedThemes = new Set(["yellow", "white", "dark", "green"]);
const viewTranslationKeys = {
  search: "navSearch",
  analytics: "navAnalytics",
  trainer: "navTrainer",
  project: "navProject",
  settings: "settings",
};

const translations = {
  en: {
    workspace: "Workspace",
    navSearch: "Search & Context",
    navAnalytics: "Data Visualization",
    navTrainer: "Idiom Trainer",
    navProject: "Project & Feedback",
    settings: "Settings",
    corpusResearch: "Corpus research",
    enZhSubtitles: "EN–ZH subtitles",
    searchTitle: "Translating idioms as easy as pie",
    searchIntro: "Search a complete idiom or any single word.",
    searchPlaceholder: "Try “hand”, “clock”, or “spill the beans”",
    searchAria: "Search idioms",
    searchShortcutFocus: "Focus search (keyboard shortcut: /)",
    kwicToggleTitle: "Switch between standard and KWIC views",
    defaultToggleTitle: "Show standard corpus view",
    kwicExamples: "{count} keyword-in-context rows",
    kwicSearchTitle: "Search results for “{query}”",
    kwicSearchCount: "{idioms} idioms · {rows} rows",
    clear: "Clear",
    try: "Try",
    idiomMatches: "Idiom matches",
    results: "results",
    result: "result",
    all: "All",
    browseCorpus: "Browse corpus",
    matching: "Matching “{query}”",
    noIdiomTitle: "No idiom found",
    noIdiomCopy: "Try a shorter word or a different spelling.",
    selectedIdiom: "Selected idiom",
    occurrences: "occurrences",
    translations: "translations",
    alignedExamples: "Aligned examples",
    clearTranslationFilter: "Clear translation filter",
    examples: "{count} examples",
    examplesFor: "{count} examples for “{equivalent}”",
    noAlignedEquivalent: "No aligned equivalent",
    noAlignedPhrase: "[no aligned phrase]",
    english: "English",
    chinese: "Chinese",
    line: "Line {line}",
    researchOverview: "Research overview",
    curatedCorpus: "Curated corpus",
    analyticsTitle: "Data visualization",
    analyticsIntro:
      "Review corpus coverage and translation patterns, then open a visual tool for another perspective.",
    distribution: "Distribution",
    translationStrategies: "Translation strategies",
    variation: "Variation",
    mostVaried: "Most varied idioms",
    distinctEquivalents: "Distinct Chinese equivalents",
    metricIdioms: "Idioms",
    metricIdiomsNote: "reviewed entries",
    metricExamples: "Examples",
    metricExamplesNote: "aligned subtitle pairs",
    metricEquivalents: "Equivalents",
    metricStrategies: "Strategies",
    metricStrategiesNote: "translation categories",
    coverage: "{percent}% coverage",
    translationCount: "{count} translations",
    wordCloudDescription:
      "Explore the most frequent idioms or Chinese translations in a flexible word cloud.",
    pieDescription:
      "Compare the relative share of translation strategies across the reviewed corpus.",
    nightingaleDescription:
      "Compare translation categories using petals with different lengths.",
    sunburstDescription:
      "Explore the hierarchy of idioms and translation strategies in concentric rings.",
    launchTool: "Open tool",
    backToTools: "Back to visualizations",
    visualTool: "Visual tool",
    allIdioms: "All idioms",
    wordCloudHint:
      "Word size reflects the number of idioms containing each word. Select a term to search the corpus.",
    wordCloudSummary: "Top {terms} words · {idioms} idioms",
    comingSoon: "Coming soon",
    comingSoonCopy:
      "This visualization workspace is prepared and will be added in the next implementation stage.",
    pieChartDescription:
      "Semantic topic distribution across the classified idiom corpus.",
    idioms: "idioms",
    categoryBreakdown: "Category breakdown",
    semanticCategories: "Semantic categories",
    category: "Category",
    idiomCount: "Count",
    share: "Share",
    roseChartDescription:
      "Idiom counts by syntactic structure, shown with radial sectors.",
    structureBreakdown: "Structure breakdown",
    syntacticStructures: "Syntactic structures",
    structureType: "Type",
    averageExamples: "Avg. examples",
    roseRadiusNote:
      "Sector radius represents idiom count. A minimum visible radius is used for the smallest category.",
    structureSummary: "{idioms} idioms · {examples} examples",
    sunburstToolDescription:
      "Three levels: structure type, semantic category, and English idiom.",
    randomTen: "Random 10 idioms",
    stratifiedTen: "Stratified random 10",
    sunburstHierarchy: "Structure → Semantic category → Idiom",
    allIdiomsStatus: "Showing all {count} idioms",
    randomIdiomsStatus: "Random sample: {count} idioms",
    stratifiedIdiomsStatus: "Stratified random sample: {count} idioms",
    sunburstNote:
      "Sector angle represents idiom count. Hover to see the full path; click a node to drill down.",
    sunburstAllSample: "All idioms",
    sunburstRandomSample: "Random sample",
    idiomCountLabel: "Idiom count",
    projectNotes: "Project notes",
    feedback: "Feedback",
    projectTitle: "Project & feedback",
    projectIntro:
      "A corpus-driven workspace for exploring how English idioms are rendered in aligned Chinese audiovisual subtitles.",
    researchReport: "Research report",
    reportTitle: "Report",
    reportIntroductionTitle: "Introduction",
    reportIntroductionCopy:
      "Established by convention, the meanings of idioms are often rooted in the cultures. Idiom translation is a challenge for subtitle translators.",
    reportMotivationTitle: "Research Motivation",
    reportMotivationCopy:
      "My passion for British and American television series sparked my interest in how English idioms are rendered in Chinese subtitles.",
    reportMethodologyTitle: "Methodology",
    reportMethodologyCopy:
      "I collected over 600 English–Chinese subtitle pairs from OpenSubtitles and used AI and codebook to assist with data cleaning and classification.",
    reportResultsTitle: "Results",
    reportResultsIntro: "Six translation strategies:",
    reportStrategyFree: "Free translation",
    reportStrategyLiteral: "Literal translation",
    reportStrategyIdiomatic: "Idiomatic substitution",
    reportStrategyOmission: "Omission",
    reportStrategyImage: "Image re-creation",
    reportStrategyAmplification: "Amplification",
    reportConclusionTitle: "Conclusion",
    reportConclusionCopy:
      "The study provides guidance for subtitle translators and helps to bridge the cultural gap between the source and target languages caused by idioms.",
    methodologyReference: "Methodology reference",
    codebookTitle: "Coding Codebook v2.0",
    codebookCopy:
      "Read the complete operational definitions, decision rules, examples, and boundary cases for the six translation strategies used in this project.",
    openCodebook: "Open the Codebook",
    aiDeclarationKicker: "AI transparency",
    aiDeclarationTitle: "AI Use Declaration",
    aiDeclarationCopy:
      "Review the AI tool used in this project, the tasks delegated to it, and the checks completed by hand.",
    openAiDeclaration: "Read the declaration",
    idiomSource: "Idiom source",
    exampleSource: "Example source",
    corpusBasis: "Idiom basis",
    magpieSourceCopy:
      "This is the MAGPIE Corpus, a large sense-annotated corpus of potentially idiomatic expressions (PIEs), based on the British National Corpus (BNC). The idiom inventory used in this project is drawn from this resource.",
    viewMagpieSource: "View MAGPIE Corpus on GitHub",
    aboutResource: "About this resource",
    corpusContains: "What the corpus contains",
    corpusContainsCopy:
      "The current review set contains 177 English idioms and 603 English–Chinese subtitle examples. Each example retains an OpenSubtitles line number and a reviewed Chinese equivalent where the alignment could be identified.",
    source: "Source",
    languagePair: "Language pair",
    languagePairValue: "English → Simplified Chinese",
    textType: "Text type",
    textTypeValue: "Audiovisual subtitles",
    datasetStatus: "Dataset status",
    datasetStatusValue: "Curated research sample",
    useLimitations: "Use and limitations",
    evidenceTitle: "Read the examples as corpus evidence",
    evidenceCopy:
      "Chinese lines are attested subtitle translations, not dictionary definitions or certified reference translations. Corpus line numbers support source checking in the aligned OpenSubtitles files.",
    limitOne: "The corpus is reviewed and filtered, not exhaustive.",
    limitTwo: "Some occurrences intentionally have no aligned equivalent.",
    limitThree: "Translation strategy labels describe the observed line.",
    limitSensitive:
      "Some subtitle examples contain coarse or offensive language as unaltered source data.",
    feedbackTitle: "Report a data issue or suggest an improvement",
    feedbackCopy:
      "Include the example ID when commenting on a specific subtitle pair.",
    name: "Name",
    email: "Email",
    message: "Message",
    feedbackPlaceholder:
      "Example: EXAMPLE-0144 — the highlighted phrase should be...",
    sendFeedback: "Send feedback",
    sending: "Sending...",
    feedbackSuccess:
      "Feedback saved. Thank you for helping improve the corpus.",
    feedbackFailure: "Feedback could not be sent. Please try again.",
    feedbackStaticNotice:
      "This public GitHub Pages version is static, so feedback cannot be submitted through this form. Please use the repository's issue page instead.",
    preferences: "Preferences",
    personalize: "Personalize",
    settingsIntro:
      "Choose the interface language and a color mode. Settings are saved on this device; corpus text itself does not change.",
    language: "Languages",
    interfaceLanguage: "Interface language",
    languageCopy:
      "This changes navigation, labels, help text, and messages. The English and Chinese corpus records remain unchanged.",
    appearance: "Appearance",
    colorMode: "Color mode",
    colorCopy:
      "Pick a gradient theme for the interface. Your selection is retained the next time you open the site.",
    optionEnglishCopy: "English interface",
    optionSimplifiedCopy: "Simplified Chinese interface",
    optionTraditionalCopy: "Traditional Chinese interface",
    themeYellow: "Warm yellow",
    themeYellowCopy: "Current palette",
    themeWhite: "Day white",
    themeWhiteCopy: "Bright neutral surface",
    themeDark: "Night black",
    themeDarkCopy: "Low-light workspace",
    themeGreen: "Eye-care green",
    themeGreenCopy: "Soft green gradient",
    settingsSaved: "Changes are saved automatically.",
    categoryFree: "Free translation",
    categoryLiteral: "Literal",
    categoryIdiomatic: "Idiomatic substitution",
    categoryImage: "Image re-creation",
    categoryOmission: "Omission",
    categoryAmplification: "Amplification",
    metaTitle: "Corpus Research",
  },
  "zh-CN": {
    workspace: "工作区",
    navSearch: "搜索与语境",
    navAnalytics: "数据可视化",
    navTrainer: "习语训练",
    navProject: "项目与反馈",
    settings: "设置",
    corpusResearch: "语料检索",
    enZhSubtitles: "英汉字幕",
    searchTitle: "翻译习语，易如反掌",
    searchIntro: "输入完整习语或任意一个英文单词。",
    searchPlaceholder: "试试“hand”“clock”或“spill the beans”",
    searchAria: "搜索习语",
    searchShortcutFocus: "聚焦搜索框（快捷键：/）",
    kwicToggleTitle: "在普通视图与 KWIC 视图之间切换",
    defaultToggleTitle: "显示普通语料视图",
    kwicExamples: "{count} 条关键词语境行",
    kwicSearchTitle: "“{query}”的检索结果",
    kwicSearchCount: "{idioms} 个习语 · {rows} 条例句",
    clear: "清除",
    try: "示例",
    idiomMatches: "匹配习语",
    results: "条结果",
    result: "条结果",
    all: "全部",
    browseCorpus: "浏览语料库",
    matching: "正在匹配“{query}”",
    noIdiomTitle: "没有找到习语",
    noIdiomCopy: "请尝试更短的单词或其他拼写。",
    selectedIdiom: "当前习语",
    occurrences: "出现次数",
    translations: "不同译法",
    alignedExamples: "对齐例句",
    clearTranslationFilter: "清除译法筛选",
    examples: "{count} 条例句",
    examplesFor: "“{equivalent}”的 {count} 条例句",
    noAlignedEquivalent: "未定位对应译法",
    noAlignedPhrase: "[未定位对应片段]",
    english: "英文",
    chinese: "中文",
    line: "第 {line} 行",
    researchOverview: "研究概览",
    curatedCorpus: "审核语料",
    analyticsTitle: "数据可视化",
    analyticsIntro:
      "查看语料覆盖和翻译规律，并选择可视化工具从其他角度探索。",
    distribution: "分布",
    translationStrategies: "翻译策略",
    variation: "差异",
    mostVaried: "中文译法最丰富的习语",
    distinctEquivalents: "不同中文对应表达",
    metricIdioms: "习语",
    metricIdiomsNote: "已审核词条",
    metricExamples: "例句",
    metricExamplesNote: "双语对齐字幕",
    metricEquivalents: "中文译法",
    metricStrategies: "翻译策略",
    metricStrategiesNote: "策略类别",
    coverage: "覆盖 {percent}%",
    translationCount: "{count} 种译法",
    wordCloudDescription:
      "以词云形式探索出现频率较高的英语习语或中文译法。",
    pieDescription: "比较已审核语料中不同翻译策略的相对占比。",
    nightingaleDescription: "使用不同长度的花瓣比较各翻译类别。",
    sunburstDescription: "通过同心环探索习语与翻译策略的层级关系。",
    launchTool: "打开工具",
    backToTools: "返回可视化列表",
    visualTool: "可视化工具",
    allIdioms: "全部习语",
    wordCloudHint: "字号表示包含该词的习语数量。点击词项可在语料库中检索。",
    wordCloudSummary: "前 {terms} 个单词 · {idioms} 个习语",
    comingSoon: "即将推出",
    comingSoonCopy: "该可视化模块的入口已准备好，将在下一阶段正式实现。",
    pieChartDescription: "已分类习语语料的语义主题分布。",
    idioms: "个习语",
    categoryBreakdown: "类别明细",
    semanticCategories: "语义类别",
    category: "类别",
    idiomCount: "数量",
    share: "占比",
    roseChartDescription: "按句法结构统计习语数量，并以径向扇区展示。",
    structureBreakdown: "结构明细",
    syntacticStructures: "句法结构",
    structureType: "类型",
    averageExamples: "平均例句数",
    roseRadiusNote:
      "扇区半径表示习语数量；最小类别使用最小可见半径。",
    structureSummary: "{idioms} 个习语 · {examples} 条例句",
    sunburstToolDescription: "三级层级：结构类型、语义类别和英语习语。",
    randomTen: "随机10个习语",
    stratifiedTen: "分层随机10个",
    sunburstHierarchy: "结构类型 → 语义类别 → 习语",
    allIdiomsStatus: "当前显示全部 {count} 个习语",
    randomIdiomsStatus: "随机抽取 {count} 个习语",
    stratifiedIdiomsStatus: "分层随机抽取 {count} 个习语",
    sunburstNote: "扇区角度表示习语数。悬停查看完整路径，点击节点可钻取。",
    sunburstAllSample: "全部样本",
    sunburstRandomSample: "随机样本",
    idiomCountLabel: "习语数",
    projectNotes: "项目说明",
    feedback: "反馈",
    projectTitle: "项目与反馈",
    projectIntro:
      "一个基于英汉影视字幕语料库，用于探索英语习语汉译方式的检索与研究工作区。",
    researchReport: "研究报告",
    reportTitle: "报告",
    reportIntroductionTitle: "引言",
    reportIntroductionCopy:
      "习语的意义经由约定俗成而确立，往往植根于文化之中。习语翻译是字幕译者面临的一项挑战。",
    reportMotivationTitle: "研究动机",
    reportMotivationCopy:
      "我对英美电视剧的热情，引发了我对英语习语如何在中文影视字幕中被再现的兴趣。",
    reportMethodologyTitle: "研究方法",
    reportMethodologyCopy:
      "我从 OpenSubtitles 收集了 600 多组英汉字幕对，并使用 AI 和 codebook 协助进行数据清洗与分类。",
    reportResultsTitle: "研究结果",
    reportResultsIntro: "六种翻译策略：",
    reportStrategyFree: "自由翻译",
    reportStrategyLiteral: "直译",
    reportStrategyIdiomatic: "习语替换",
    reportStrategyOmission: "省略",
    reportStrategyImage: "意象重构",
    reportStrategyAmplification: "加注",
    reportConclusionTitle: "结论",
    reportConclusionCopy:
      "本研究为字幕译者提供参考，并帮助弥合习语在源语言与目标语言之间造成的文化鸿沟。",
    methodologyReference: "方法论参考",
    codebookTitle: "编码手册 Codebook v2.0",
    codebookCopy:
      "查看本研究所用六种翻译策略的完整操作性定义、判定规则、正反例和边界案例。",
    openCodebook: "打开编码手册",
    aiDeclarationKicker: "AI 使用透明度",
    aiDeclarationTitle: "AI 使用声明",
    aiDeclarationCopy:
      "查看项目使用的 AI 工具、交由 AI 协助完成的任务，以及本人进行的人工检查。",
    openAiDeclaration: "阅读声明",
    idiomSource: "习语来源",
    exampleSource: "例句来源",
    corpusBasis: "习语基础语料",
    magpieSourceCopy:
      "本项目使用的是 MAGPIE Corpus。该语料库基于英国国家语料库（BNC）构建，收录大量可能具有习语性的表达（PIEs），并提供语义标注。本项目的习语清单来自该资源。",
    viewMagpieSource: "在 GitHub 查看 MAGPIE Corpus",
    aboutResource: "关于本语料库",
    corpusContains: "语料库包含什么",
    corpusContainsCopy:
      "当前审核集包含 177 个英语习语和 603 条英汉双语字幕例句。每条记录保留 OpenSubtitles 行号，并在能够确认对齐时记录中文对应表达。",
    source: "数据来源",
    languagePair: "语言对",
    languagePairValue: "英语 → 简体中文",
    textType: "文本类型",
    textTypeValue: "影视字幕",
    datasetStatus: "数据状态",
    datasetStatusValue: "人工审核研究样本",
    useLimitations: "使用与局限",
    evidenceTitle: "将例句视为语料证据",
    evidenceCopy:
      "中文行来自真实字幕译文，并非词典释义或认证参考译文。语料行号可用于在对齐的 OpenSubtitles 文件中核查来源。",
    limitOne: "语料经过审核和筛选，并非穷尽所有实例。",
    limitTwo: "部分实例没有能够确认的对齐译法。",
    limitThree: "翻译策略标签描述该句中的实际处理方式。",
    limitSensitive:
      "部分字幕例句作为未经改写的原始语料，可能包含粗俗或冒犯性表达。",
    feedbackTitle: "报告数据问题或提出改进建议",
    feedbackCopy: "评论具体字幕时，请附上对应例句 ID。",
    name: "姓名",
    email: "邮箱",
    message: "反馈内容",
    feedbackPlaceholder:
      "示例：EXAMPLE-0144 — 高亮的中文片段应改为……",
    sendFeedback: "提交反馈",
    sending: "正在提交……",
    feedbackSuccess: "反馈已保存，感谢帮助改进语料库。",
    feedbackFailure: "反馈提交失败，请稍后重试。",
    feedbackStaticNotice:
      "当前 GitHub Pages 公开展示版为静态网站，无法通过此表单提交反馈。请前往项目仓库的 Issues 页面反馈。",
    preferences: "偏好设置",
    personalize: "个性化",
    settingsIntro:
      "选择界面语言和颜色模式。设置会保存在本机，语料文本本身不会改变。",
    language: "语言",
    interfaceLanguage: "界面语言",
    languageCopy:
      "此设置会改变导航、标签、说明和提示信息；英文与中文语料记录保持不变。",
    appearance: "外观",
    colorMode: "颜色模式",
    colorCopy:
      "选择界面渐变主题，设置会保留到下次打开网站。",
    optionEnglishCopy: "英文界面",
    optionSimplifiedCopy: "简体中文界面",
    optionTraditionalCopy: "繁体中文界面",
    themeYellow: "暖黄色",
    themeYellowCopy: "当前配色",
    themeWhite: "白色白天模式",
    themeWhiteCopy: "明亮中性界面",
    themeDark: "黑色夜间模式",
    themeDarkCopy: "低亮度工作区",
    themeGreen: "绿色护眼模式",
    themeGreenCopy: "柔和绿色渐变",
    settingsSaved: "更改会自动保存。",
    categoryFree: "意译",
    categoryLiteral: "直译",
    categoryIdiomatic: "习语替换",
    categoryImage: "意象重构",
    categoryOmission: "省略",
    categoryAmplification: "加注",
    metaTitle: "语料检索",
  },
  "zh-TW": {
    workspace: "工作區",
    navSearch: "搜尋與語境",
    navAnalytics: "資料視覺化",
    navTrainer: "習語訓練",
    navProject: "專案與回饋",
    settings: "設定",
    corpusResearch: "語料檢索",
    enZhSubtitles: "英漢字幕",
    searchTitle: "翻譯習語，易如反掌",
    searchIntro: "輸入完整習語或任意一個英文單詞。",
    searchPlaceholder: "試試「hand」「clock」或「spill the beans」",
    searchAria: "搜尋習語",
    searchShortcutFocus: "聚焦搜尋框（快捷鍵：/）",
    kwicToggleTitle: "在一般視圖與 KWIC 視圖之間切換",
    defaultToggleTitle: "顯示一般語料視圖",
    kwicExamples: "{count} 筆關鍵詞語境列",
    kwicSearchTitle: "「{query}」的搜尋結果",
    kwicSearchCount: "{idioms} 個習語 · {rows} 筆例句",
    clear: "清除",
    try: "示例",
    idiomMatches: "匹配習語",
    results: "筆結果",
    result: "筆結果",
    all: "全部",
    browseCorpus: "瀏覽語料庫",
    matching: "正在匹配「{query}」",
    noIdiomTitle: "沒有找到習語",
    noIdiomCopy: "請嘗試更短的單詞或其他拼寫。",
    selectedIdiom: "目前習語",
    occurrences: "出現次數",
    translations: "不同譯法",
    alignedExamples: "對齊例句",
    clearTranslationFilter: "清除譯法篩選",
    examples: "{count} 筆例句",
    examplesFor: "「{equivalent}」的 {count} 筆例句",
    noAlignedEquivalent: "未定位對應譯法",
    noAlignedPhrase: "[未定位對應片段]",
    english: "英文",
    chinese: "中文",
    line: "第 {line} 行",
    researchOverview: "研究概覽",
    curatedCorpus: "審核語料",
    analyticsTitle: "資料視覺化",
    analyticsIntro:
      "查看語料覆蓋和翻譯規律，並選擇視覺化工具從其他角度探索。",
    distribution: "分布",
    translationStrategies: "翻譯策略",
    variation: "差異",
    mostVaried: "中文譯法最豐富的習語",
    distinctEquivalents: "不同中文對應表達",
    metricIdioms: "習語",
    metricIdiomsNote: "已審核詞條",
    metricExamples: "例句",
    metricExamplesNote: "雙語對齊字幕",
    metricEquivalents: "中文譯法",
    metricStrategies: "翻譯策略",
    metricStrategiesNote: "策略類別",
    coverage: "覆蓋 {percent}%",
    translationCount: "{count} 種譯法",
    wordCloudDescription:
      "以詞雲形式探索出現頻率較高的英語習語或中文譯法。",
    pieDescription: "比較已審核語料中不同翻譯策略的相對占比。",
    nightingaleDescription: "使用不同長度的花瓣比較各翻譯類別。",
    sunburstDescription: "透過同心環探索習語與翻譯策略的層級關係。",
    launchTool: "開啟工具",
    backToTools: "返回視覺化列表",
    visualTool: "視覺化工具",
    allIdioms: "全部習語",
    wordCloudHint: "字號表示包含該詞的習語數量。點擊詞項可在語料庫中檢索。",
    wordCloudSummary: "前 {terms} 個單詞 · {idioms} 個習語",
    comingSoon: "即將推出",
    comingSoonCopy: "此視覺化模組的入口已準備好，將於下一階段正式實作。",
    pieChartDescription: "已分類習語語料的語義主題分布。",
    idioms: "個習語",
    categoryBreakdown: "類別明細",
    semanticCategories: "語義類別",
    category: "類別",
    idiomCount: "數量",
    share: "占比",
    roseChartDescription: "按句法結構統計習語數量，並以徑向扇區展示。",
    structureBreakdown: "結構明細",
    syntacticStructures: "句法結構",
    structureType: "類型",
    averageExamples: "平均例句數",
    roseRadiusNote:
      "扇區半徑表示習語數量；最小類別使用最小可見半徑。",
    structureSummary: "{idioms} 個習語 · {examples} 筆例句",
    sunburstToolDescription: "三級層級：結構類型、語義類別和英語習語。",
    randomTen: "隨機10個習語",
    stratifiedTen: "分層隨機10個",
    sunburstHierarchy: "結構類型 → 語義類別 → 習語",
    allIdiomsStatus: "目前顯示全部 {count} 個習語",
    randomIdiomsStatus: "隨機抽取 {count} 個習語",
    stratifiedIdiomsStatus: "分層隨機抽取 {count} 個習語",
    sunburstNote: "扇區角度表示習語數。懸停查看完整路徑，點擊節點可鑽取。",
    sunburstAllSample: "全部樣本",
    sunburstRandomSample: "隨機樣本",
    idiomCountLabel: "習語數",
    projectNotes: "專案說明",
    feedback: "回饋",
    projectTitle: "專案與回饋",
    projectIntro:
      "一個基於英漢影視字幕語料庫，用於探索英語習語漢譯方式的檢索與研究工作區。",
    researchReport: "研究報告",
    reportTitle: "報告",
    reportIntroductionTitle: "引言",
    reportIntroductionCopy:
      "習語的意義經由約定俗成而確立，往往植根於文化之中。習語翻譯是字幕譯者面臨的一項挑戰。",
    reportMotivationTitle: "研究動機",
    reportMotivationCopy:
      "我對英美電視劇的熱情，引發了我對英語習語如何在中文影視字幕中被再現的興趣。",
    reportMethodologyTitle: "研究方法",
    reportMethodologyCopy:
      "我從 OpenSubtitles 收集了 600 多組英漢字幕對，並使用 AI 和 codebook 協助進行資料清洗與分類。",
    reportResultsTitle: "研究結果",
    reportResultsIntro: "六種翻譯策略：",
    reportStrategyFree: "自由翻譯",
    reportStrategyLiteral: "直譯",
    reportStrategyIdiomatic: "習語替換",
    reportStrategyOmission: "省略",
    reportStrategyImage: "意象重構",
    reportStrategyAmplification: "加註",
    reportConclusionTitle: "結論",
    reportConclusionCopy:
      "本研究為字幕譯者提供參考，並幫助彌合習語在來源語言與目標語言之間造成的文化鴻溝。",
    methodologyReference: "方法論參考",
    codebookTitle: "編碼手冊 Codebook v2.0",
    codebookCopy:
      "查看本研究使用六種翻譯策略的完整操作性定義、判定規則、正反例和邊界案例。",
    openCodebook: "開啟編碼手冊",
    aiDeclarationKicker: "AI 使用透明度",
    aiDeclarationTitle: "AI 使用聲明",
    aiDeclarationCopy:
      "查看專案使用的 AI 工具、交由 AI 協助完成的任務，以及本人進行的人工檢查。",
    openAiDeclaration: "閱讀聲明",
    idiomSource: "習語來源",
    exampleSource: "例句來源",
    corpusBasis: "習語基礎語料",
    magpieSourceCopy:
      "本專案使用的是 MAGPIE Corpus。該語料庫基於英國國家語料庫（BNC）建構，收錄大量可能具有習語性的表達（PIEs），並提供語義標註。本專案的習語清單來自此資源。",
    viewMagpieSource: "在 GitHub 查看 MAGPIE Corpus",
    aboutResource: "關於本語料庫",
    corpusContains: "語料庫包含什麼",
    corpusContainsCopy:
      "目前審核集包含 177 個英語習語和 603 筆英漢雙語字幕例句。每筆記錄保留 OpenSubtitles 行號，並在能夠確認對齊時記錄中文對應表達。",
    source: "資料來源",
    languagePair: "語言對",
    languagePairValue: "英語 → 簡體中文",
    textType: "文本類型",
    textTypeValue: "影視字幕",
    datasetStatus: "資料狀態",
    datasetStatusValue: "人工審核研究樣本",
    useLimitations: "使用與限制",
    evidenceTitle: "將例句視為語料證據",
    evidenceCopy:
      "中文行來自真實字幕譯文，並非詞典釋義或認證參考譯文。語料行號可用於在對齊的 OpenSubtitles 檔案中核查來源。",
    limitOne: "語料經過審核和篩選，並非窮盡所有實例。",
    limitTwo: "部分實例沒有能夠確認的對齊譯法。",
    limitThree: "翻譯策略標籤描述該句中的實際處理方式。",
    limitSensitive:
      "部分字幕例句作為未經改寫的原始語料，可能包含粗俗或冒犯性表達。",
    feedbackTitle: "回報資料問題或提出改進建議",
    feedbackCopy: "評論具體字幕時，請附上對應例句 ID。",
    name: "姓名",
    email: "電子郵件",
    message: "回饋內容",
    feedbackPlaceholder: "示例：EXAMPLE-0144 — 高亮的中文片段應改為……",
    sendFeedback: "提交回饋",
    sending: "正在提交……",
    feedbackSuccess: "回饋已保存，感謝協助改進語料庫。",
    feedbackFailure: "回饋提交失敗，請稍後重試。",
    feedbackStaticNotice:
      "目前 GitHub Pages 公開展示版為靜態網站，無法透過此表單提交回饋。請前往專案儲存庫的 Issues 頁面回饋。",
    preferences: "偏好設定",
    personalize: "個人化",
    settingsIntro:
      "選擇介面語言和顏色模式。設定會保存在本機，語料文本本身不會改變。",
    language: "語言",
    interfaceLanguage: "介面語言",
    languageCopy:
      "此設定會改變導航、標籤、說明和提示訊息；英文與中文語料記錄保持不變。",
    appearance: "外觀",
    colorMode: "顏色模式",
    colorCopy: "選擇介面漸變主題，設定會保留到下次開啟網站。",
    optionEnglishCopy: "英文介面",
    optionSimplifiedCopy: "簡體中文介面",
    optionTraditionalCopy: "繁體中文介面",
    themeYellow: "暖黃色",
    themeYellowCopy: "目前配色",
    themeWhite: "白色白天模式",
    themeWhiteCopy: "明亮中性介面",
    themeDark: "黑色夜間模式",
    themeDarkCopy: "低亮度工作區",
    themeGreen: "綠色護眼模式",
    themeGreenCopy: "柔和綠色漸變",
    settingsSaved: "變更會自動保存。",
    categoryFree: "意譯",
    categoryLiteral: "直譯",
    categoryIdiomatic: "習語替換",
    categoryImage: "意象重構",
    categoryOmission: "省略",
    categoryAmplification: "加註",
    metaTitle: "語料檢索",
  },
};

const elements = {
  sidebar: document.querySelector("#sidebar"),
  menuButton: document.querySelector("#menuButton"),
  mobileScrim: document.querySelector("#mobileScrim"),
  viewLabel: document.querySelector("#viewLabel"),
  topbarCount: document.querySelector("#topbarCount"),
  searchForm: document.querySelector("#searchForm"),
  searchInput: document.querySelector("#searchInput"),
  searchShortcut: document.querySelector("#searchShortcut"),
  kwicToggle: document.querySelector("#kwicToggle"),
  defaultToggle: document.querySelector("#defaultToggle"),
  kwicPanel: document.querySelector("#kwicPanel"),
  kwicIdiomTitle: document.querySelector("#kwicIdiomTitle"),
  kwicCount: document.querySelector("#kwicCount"),
  kwicList: document.querySelector("#kwicList"),
  clearSearch: document.querySelector("#clearSearch"),
  suggestions: document.querySelector("#suggestions"),
  matchCount: document.querySelector("#matchCount"),
  matchResultLabel: document.querySelector("#matchResultLabel"),
  matchList: document.querySelector("#matchList"),
  idiomDetail: document.querySelector("#idiomDetail"),
  emptyState: document.querySelector("#emptyState"),
  idiomTitle: document.querySelector("#idiomTitle"),
  occurrenceCount: document.querySelector("#occurrenceCount"),
  equivalentCount: document.querySelector("#equivalentCount"),
  equivalentFilter: document.querySelector("#equivalentFilter"),
  visibleExampleLabel: document.querySelector("#visibleExampleLabel"),
  clearFilter: document.querySelector("#clearFilter"),
  exampleList: document.querySelector("#exampleList"),
  vizLauncher: document.querySelector("#vizLauncher"),
  wordCloudTool: document.querySelector("#wordCloudTool"),
  pieChartTool: document.querySelector("#pieChartTool"),
  semanticPieChart: document.querySelector("#semanticPieChart"),
  pieLegend: document.querySelector("#pieLegend"),
  pieDataBody: document.querySelector("#pieDataBody"),
  pieTotalIdioms: document.querySelector("#pieTotalIdioms"),
  nightingaleChartTool: document.querySelector("#nightingaleChartTool"),
  nightingaleChart: document.querySelector("#nightingaleChart"),
  roseLegend: document.querySelector("#roseLegend"),
  roseDataBody: document.querySelector("#roseDataBody"),
  roseTotalIdioms: document.querySelector("#roseTotalIdioms"),
  roseExamplesSummary: document.querySelector("#roseExamplesSummary"),
  sunburstChartTool: document.querySelector("#sunburstChartTool"),
  sunburstChart: document.querySelector("#sunburstChart"),
  sunburstStatus: document.querySelector("#sunburstStatus"),
  randomSunburstButton: document.querySelector("#randomSunburstButton"),
  stratifiedSunburstButton: document.querySelector("#stratifiedSunburstButton"),
  visualizationPlaceholder: document.querySelector(
    "#visualizationPlaceholder",
  ),
  wordCloudStage: document.querySelector("#wordCloudStage"),
  wordCloudSummary: document.querySelector("#wordCloudSummary"),
  wordCloudIdiomCount: document.querySelector("#wordCloudIdiomCount"),
  placeholderToolTitle: document.querySelector("#placeholderToolTitle"),
  analyticsOverview: document.querySelector("#analyticsOverview"),
  metricGrid: document.querySelector("#metricGrid"),
  vizOccurrenceCount: document.querySelector("#vizOccurrenceCount"),
  strategyChart: document.querySelector("#strategyChart"),
  variationList: document.querySelector("#variationList"),
  feedbackForm: document.querySelector("#feedbackForm"),
  feedbackStaticNotice: document.querySelector("#feedbackStaticNotice"),
  toast: document.querySelector("#toast"),
  settingsButton: document.querySelector("#settingsButton"),
};

function t(key, variables = {}) {
  const dictionary = translations[state.language] ?? translations.en;
  let value = dictionary[key] ?? translations.en[key] ?? key;
  for (const [name, replacement] of Object.entries(variables)) {
    value = value.replaceAll(`{${name}}`, String(replacement));
  }
  return value;
}

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceStorageKey) ?? "{}");
    if (supportedLanguages.has(saved.language)) {
      state.language = saved.language;
    }
    if (supportedThemes.has(saved.theme)) {
      state.theme = saved.theme;
    }
  } catch {
    localStorage.removeItem(preferenceStorageKey);
  }
}

function persistPreferences() {
  localStorage.setItem(
    preferenceStorageKey,
    JSON.stringify({ language: state.language, theme: state.theme }),
  );
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeMetaColors[state.theme] ?? "#fffdf4");
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.setAttribute("title", t(element.dataset.i18nTitle));
  });

  elements.viewLabel.textContent = t(viewTranslationKeys[state.activeView]);
  document.title = `Easy As Idiom | ${t(viewTranslationKeys[state.activeView])}`;
  elements.topbarCount.textContent = t("examples", {
    count: state.corpus.meta.totalExamples,
  });
  updateSettingSelections();
  const trainerFrame = document.querySelector(".trainer-frame");
  trainerFrame?.contentWindow?.postMessage(
    { type: "easy-as-idiom-language", language: state.language },
    window.location.origin,
  );

  if (state.corpus) {
    renderMatches(searchIdioms(state.query));
    renderSelectedIdiom();
    renderKwic();
    renderWordCloud();
    renderAnalyticsOverview();
    renderSemanticPieChart();
    renderNightingaleChart();
    if (state.analyticsTool === "sunburst") {
      renderSunburst();
    }
  }
}

function updateSettingSelections() {
  document.querySelectorAll("button[data-language]").forEach((button) => {
    const selected = button.dataset.language === state.language;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  document.querySelectorAll("button[data-theme]").forEach((button) => {
    const selected = button.dataset.theme === state.theme;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  elements.settingsButton.classList.toggle(
    "is-active",
    state.activeView === "settings",
  );
}

function categoryLabel(category) {
  const keys = {
    free: "categoryFree",
    literal: "categoryLiteral",
    idiomatic_substitution: "categoryIdiomatic",
    image_recreation: "categoryImage",
    omission: "categoryOmission",
    amplification: "categoryAmplification",
  };
  return t(keys[category] ?? category);
}

const themeMetaColors = {
  yellow: "#fffdf4",
  white: "#ffffff",
  dark: "#0b111b",
  green: "#f7fbf4",
};

async function init() {
  loadPreferences();
  applyTheme();
  try {
    const [
      corpusResponse,
      semanticResponse,
      structuresResponse,
      sunburstResponse,
    ] = await Promise.all([
      fetch("./data/corpus.json"),
      fetch("./data/semantic-categories.json"),
      fetch("./data/idiom-structures.json"),
      fetch("./data/idiom-sunburst.json"),
    ]);
    if (
      !corpusResponse.ok ||
      !semanticResponse.ok ||
      !structuresResponse.ok ||
      !sunburstResponse.ok
    ) {
      throw new Error(
        `Data request failed: corpus=${corpusResponse.status}, semantic=${semanticResponse.status}, structures=${structuresResponse.status}, sunburst=${sunburstResponse.status}`,
      );
    }
    [
      state.corpus,
      state.semanticCategories,
      state.idiomStructures,
      state.sunburstData,
    ] = await Promise.all([
      corpusResponse.json(),
      semanticResponse.json(),
      structuresResponse.json(),
      sunburstResponse.json(),
    ]);
    const initial =
      state.corpus.idioms.find((item) => item.idiom === "around the clock") ??
      state.corpus.idioms[0];
    state.selectedIdiom = initial?.idiomId ?? null;
    bindEvents();
    configureStaticHosting();
    applyHashView();
    applyLanguage();
    window.addEventListener("hashchange", applyHashView);
  } catch (error) {
    elements.matchList.innerHTML =
      '<div class="match-button"><strong>Could not load corpus</strong><small>Start the local server and refresh.</small></div>';
    console.error(error);
  }
}

function configureStaticHosting() {
  const isStaticHost =
    window.location.protocol === "file:" ||
    window.location.hostname.endsWith(".github.io");
  if (!isStaticHost) return;
  elements.feedbackForm.hidden = true;
  elements.feedbackStaticNotice.hidden = false;
}

function applyHashView() {
  const requestedView = window.location.hash.replace(/^#/, "");
  if (viewTranslationKeys[requestedView]) {
    switchView(requestedView);
  }
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.view === "analytics") {
        openVisualizationTool("grid");
      }
      switchView(button.dataset.view);
    });
  });

  elements.settingsButton.addEventListener("click", () => {
    switchView("settings");
  });

  elements.menuButton.addEventListener("click", () => {
    const open = elements.sidebar.classList.toggle("is-open");
    elements.mobileScrim.classList.toggle("is-open", open);
    elements.menuButton.setAttribute("aria-expanded", String(open));
  });

  elements.mobileScrim.addEventListener("click", closeMobileNav);

  elements.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runSearch(elements.searchInput.value);
    elements.searchInput.blur();
  });

  elements.searchInput.addEventListener("input", () => {
    const query = elements.searchInput.value;
    elements.clearSearch.classList.toggle("is-visible", Boolean(query));
    renderSuggestions(query);
  });

  elements.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideSuggestions();
      elements.searchInput.blur();
    }
  });

  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement?.tagName;
    if (
      event.key === "/" &&
      state.activeView === "search" &&
      !["INPUT", "TEXTAREA"].includes(tag)
    ) {
      event.preventDefault();
      switchView("search");
      elements.searchInput.focus();
    }
  });

  elements.clearSearch.addEventListener("click", () => {
    elements.searchInput.value = "";
    elements.clearSearch.classList.remove("is-visible");
    hideSuggestions();
    runSearch("");
    elements.searchInput.focus();
  });

  elements.searchShortcut.addEventListener("click", () => {
    elements.searchInput.focus();
  });

  elements.kwicToggle.addEventListener("click", () => {
    setDisplayMode("kwic");
  });

  elements.defaultToggle.addEventListener("click", () => {
    setDisplayMode("standard");
  });

  document.querySelectorAll("[data-query]").forEach((button) => {
    button.addEventListener("click", () => {
      elements.searchInput.value = button.dataset.query;
      elements.clearSearch.classList.add("is-visible");
      runSearch(button.dataset.query);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      !elements.suggestions.contains(event.target) &&
      event.target !== elements.searchInput
    ) {
      hideSuggestions();
    }
  });

  elements.equivalentFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-equivalent]");
    if (!button) return;
    state.selectedEquivalent = button.dataset.equivalent;
    renderSelectedIdiom();
  });

  elements.clearFilter.addEventListener("click", () => {
    state.selectedEquivalent = "";
    renderSelectedIdiom();
  });

  elements.feedbackForm.addEventListener("submit", submitFeedback);

  document.querySelectorAll("button[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      state.language = button.dataset.language;
      persistPreferences();
      applyLanguage();
    });
  });

  document.querySelectorAll("button[data-theme]").forEach((button) => {
    button.addEventListener("click", () => {
      state.theme = button.dataset.theme;
      persistPreferences();
      applyTheme();
      updateSettingSelections();
      if (state.analyticsTool === "sunburst") {
        renderSunburst();
      }
    });
  });

  document.querySelectorAll("[data-open-tool]").forEach((button) => {
    button.addEventListener("click", () => {
      openVisualizationTool(button.dataset.openTool);
    });
  });

  document.querySelectorAll("[data-close-tool]").forEach((button) => {
    button.addEventListener("click", () => {
      openVisualizationTool("grid");
    });
  });

  elements.wordCloudStage.addEventListener("click", (event) => {
    const term = event.target.closest("[data-cloud-query]");
    if (!term) return;
    const query = term.dataset.cloudQuery;
    switchView("search");
    elements.searchInput.value = query;
    elements.clearSearch.classList.add("is-visible");
    runSearch(query);
  });

  elements.randomSunburstButton.addEventListener("click", () => {
    const sample = shuffleItems(state.sunburstData.detail).slice(0, 10);
    state.sunburstMode = "random";
    state.sunburstItems = sample;
    renderSunburst();
  });

  elements.stratifiedSunburstButton.addEventListener("click", () => {
    const byStructure = new Map();
    for (const item of state.sunburstData.detail) {
      if (!byStructure.has(item.structureType)) {
        byStructure.set(item.structureType, []);
      }
      byStructure.get(item.structureType).push(item);
    }
    const eligibleStructures = state.sunburstData.meta.structureOrder.filter(
      (structure) => (byStructure.get(structure)?.length ?? 0) >= 3,
    );
    const chosenStructures = shuffleItems(eligibleStructures).slice(0, 4);
    const sample = [];
    const remaining = new Map();
    for (const structure of chosenStructures) {
      const shuffled = shuffleItems(byStructure.get(structure));
      sample.push(...shuffled.slice(0, 2));
      remaining.set(structure, shuffled.slice(2));
    }
    for (const structure of shuffleItems(chosenStructures).slice(0, 2)) {
      sample.push(remaining.get(structure)[0]);
    }
    state.sunburstMode = "stratified";
    state.sunburstItems = sample;
    renderSunburst();
  });

  window.addEventListener("resize", () => {
    if (state.sunburstChartInstance) {
      state.sunburstChartInstance.resize();
    }
  });

  elements.variationList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-idiom]");
    if (!button) return;
    state.selectedIdiom = button.dataset.openIdiom;
    state.selectedEquivalent = "";
    elements.searchInput.value =
      state.corpus.idioms.find((item) => item.idiomId === state.selectedIdiom)
        ?.idiom ?? "";
    elements.clearSearch.classList.add("is-visible");
    switchView("search");
    runSearch(elements.searchInput.value);
  });
}

function switchView(view) {
  if (!viewTranslationKeys[view]) return;
  state.activeView = view;
  document.querySelectorAll(".view").forEach((section) => {
    section.classList.toggle(
      "is-active",
      section.id === `${view}View`,
    );
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
  elements.settingsButton.classList.toggle("is-active", view === "settings");
  elements.settingsButton.setAttribute(
    "aria-current",
    view === "settings" ? "page" : "false",
  );
  elements.viewLabel.textContent = t(viewTranslationKeys[view]);
  document.title = `Easy As Idiom | ${t(viewTranslationKeys[view])}`;
  closeMobileNav();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeMobileNav() {
  elements.sidebar.classList.remove("is-open");
  elements.mobileScrim.classList.remove("is-open");
  elements.menuButton.setAttribute("aria-expanded", "false");
}

function setDisplayMode(mode) {
  state.displayMode = mode;
  const kwicActive = mode === "kwic";
  elements.kwicToggle.classList.toggle("is-active", kwicActive);
  elements.defaultToggle.classList.toggle("is-active", !kwicActive);
  elements.kwicToggle.setAttribute("aria-selected", String(kwicActive));
  elements.defaultToggle.setAttribute("aria-selected", String(!kwicActive));
  document.querySelector(".research-layout").hidden = kwicActive;
  elements.kwicPanel.hidden = !kwicActive;
  if (kwicActive) {
    renderKwic();
  }
}

function normalize(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .toLocaleLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function searchIdioms(query) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return state.corpus.idioms;
  const queryTokens = tokenizedEnglish(normalizedQuery);

  return state.corpus.idioms
    .map((item) => {
      const idiom = normalize(item.idiom);
      const idiomTokens = tokenizedEnglish(idiom);
      const equivalents = item.equivalents.map((entry) =>
        normalize(entry.text),
      );
      let score = 99;
      if (idiom === normalizedQuery) score = 0;
      else if (matchesTokenSequence(idiomTokens, queryTokens, false)) score = 1;
      else if (matchesTokenSequence(idiomTokens, queryTokens, true)) score = 2;
      else if (equivalents.some((value) => value.includes(normalizedQuery))) {
        score = 5;
      }
      return { item, score };
    })
    .filter((entry) => entry.score < 99)
    .sort(
      (left, right) =>
        left.score - right.score ||
        Number(right.item.occurrenceCount) - Number(left.item.occurrenceCount) ||
        left.item.idiom.localeCompare(right.item.idiom),
    )
    .map((entry) => entry.item);
}

function tokenizedEnglish(value) {
  return String(value ?? "")
    .toLocaleLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9']+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function matchesTokenSequence(idiomTokens, queryTokens, allowLastPrefix) {
  if (!queryTokens.length || queryTokens.length > idiomTokens.length) {
    return false;
  }
  for (
    let start = 0;
    start <= idiomTokens.length - queryTokens.length;
    start += 1
  ) {
    const matches = queryTokens.every((queryToken, offsets) => {
      const idiomToken = idiomTokens[start + offsets];
      const isLast = offsets === queryTokens.length - 1;
      if (allowLastPrefix && isLast && queryToken.length >= 3) {
        return idiomToken.startsWith(queryToken);
      }
      return idiomToken === queryToken;
    });
    if (matches) return true;
  }
  return false;
}

function runSearch(query) {
  hideSuggestions();
  state.query = query.trim();
  state.selectedEquivalent = "";
  const results = searchIdioms(state.query);
  state.searchResults = results;
  renderMatches(results);
  if (!results.length) {
    state.selectedIdiom = null;
    renderNoResults();
    return;
  }
  if (!results.some((item) => item.idiomId === state.selectedIdiom)) {
    state.selectedIdiom = results[0].idiomId;
    state.selectedEquivalent = "";
  }
  renderSelectedIdiom();
}

function renderMatches(results) {
  elements.matchCount.textContent = String(results.length);
  elements.matchResultLabel.textContent = t(
    results.length === 1 ? "result" : "results",
  );
  elements.matchList.replaceChildren();

  for (const item of results) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "match-button";
    button.classList.toggle("is-active", item.idiomId === state.selectedIdiom);
    button.dataset.idiomId = item.idiomId;

    button.innerHTML = `
      <span>
        <strong>${escapeHtml(item.idiom)}</strong>
      </span>
      <span class="match-badge">${item.occurrenceCount}</span>
    `;
    button.addEventListener("click", () => {
      state.selectedIdiom = item.idiomId;
      state.selectedEquivalent = "";
      renderMatches(results);
      renderSelectedIdiom();
      elements.idiomDetail.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    elements.matchList.append(button);
  }
}

function renderNoResults() {
  elements.idiomDetail.hidden = true;
  elements.emptyState.hidden = false;
  elements.emptyState.querySelector("h2").textContent = t("noIdiomTitle");
  elements.emptyState.querySelector("p").textContent = t("noIdiomCopy");
  if (state.displayMode === "kwic") {
    renderKwic();
  }
}

function renderSelectedIdiom() {
  const idiom = state.corpus?.idioms.find(
    (item) => item.idiomId === state.selectedIdiom,
  );
  if (!idiom) {
    renderNoResults();
    return;
  }

  elements.emptyState.hidden = true;
  elements.idiomDetail.hidden = false;
  elements.idiomTitle.textContent = idiom.idiom;
  elements.occurrenceCount.textContent = String(idiom.occurrenceCount);
  elements.equivalentCount.textContent = String(idiom.equivalentCount);

  renderEquivalentFilter(idiom);
  const visibleExamples =
    state.selectedEquivalent === ""
      ? idiom.examples
      : idiom.examples.filter(
          (example) => example.chineseEquivalent === state.selectedEquivalent,
        );
  elements.visibleExampleLabel.textContent =
    state.selectedEquivalent === ""
      ? t("examples", { count: visibleExamples.length })
      : t("examplesFor", {
          count: visibleExamples.length,
          equivalent: state.selectedEquivalent,
        });
  elements.clearFilter.hidden = state.selectedEquivalent === "";
  renderExamples(visibleExamples);
  if (state.displayMode === "kwic") {
    renderKwic();
  }
}

function renderEquivalentFilter(idiom) {
  elements.equivalentFilter.replaceChildren();
  const all = document.createElement("button");
  all.type = "button";
  all.className = "equivalent-pill";
  all.classList.toggle("is-active", state.selectedEquivalent === "");
  all.dataset.equivalent = "";
  all.innerHTML = `${t("all")} <span>${idiom.occurrenceCount}</span>`;
  elements.equivalentFilter.append(all);

  for (const equivalent of idiom.equivalents) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "equivalent-pill";
    button.classList.toggle(
      "is-active",
      state.selectedEquivalent === equivalent.text,
    );
    button.dataset.equivalent = equivalent.text;
    button.innerHTML = `${escapeHtml(equivalent.text)} <span>${equivalent.count}</span>`;
    elements.equivalentFilter.append(button);
  }
}

function renderExamples(examples) {
  elements.exampleList.replaceChildren();
  for (const example of examples) {
    const card = document.createElement("article");
    card.className = "example-card";
    card.innerHTML = `
      <div class="example-topline">
        <span class="example-id">${escapeHtml(example.exampleId)}</span>
      </div>
      <div class="example-language">
        <div class="language-label">${escapeHtml(t("english"))}</div>
        <p class="sentence">${highlightEnglish(example.english, example.idiom)}</p>
      </div>
      <div class="example-language">
        <div class="language-label chinese">${escapeHtml(t("chinese"))}</div>
        <p class="sentence zh">${highlightChinese(example.chinese, example.chineseEquivalent)}</p>
      </div>
      <footer class="example-meta">
        <span>${escapeHtml(t("line", { line: example.corpusLine.toLocaleString("en-US") }))}</span>
        <span class="strategy-tag">${escapeHtml(categoryLabel(example.category))}</span>
      </footer>
    `;
    elements.exampleList.append(card);
  }
}

function renderKwic() {
  const selectedIdiom = state.corpus?.idioms.find(
    (item) => item.idiomId === state.selectedIdiom,
  );
  const useSearchResults = Boolean(
    state.query && state.searchResults.length,
  );
  const idioms = useSearchResults
    ? state.searchResults
    : selectedIdiom
      ? [selectedIdiom]
      : [];
  if (!idioms.length) {
    elements.kwicIdiomTitle.textContent = "";
    elements.kwicCount.textContent = "";
    elements.kwicList.innerHTML = `
      <div class="kwic-empty">
        <strong>${escapeHtml(t("noIdiomTitle"))}</strong>
        <span>${escapeHtml(t("noIdiomCopy"))}</span>
      </div>
    `;
    return;
  }

  const examples = useSearchResults
    ? idioms.flatMap((item) => item.examples)
    : state.selectedEquivalent === ""
      ? selectedIdiom.examples
      : selectedIdiom.examples.filter(
          (example) => example.chineseEquivalent === state.selectedEquivalent,
        );
  const multipleIdioms = idioms.length > 1;
  elements.kwicIdiomTitle.textContent = multipleIdioms
    ? t("kwicSearchTitle", { query: state.query })
    : idioms[0].idiom;
  elements.kwicCount.textContent = multipleIdioms
    ? t("kwicSearchCount", {
        idioms: idioms.length,
        rows: examples.length,
      })
    : t("kwicExamples", { count: examples.length });
  elements.kwicList.innerHTML = examples
    .map((example) => {
      const parts = getKwicParts(example);
      return `
        <article class="kwic-row${multipleIdioms ? " has-idiom-label" : ""}">
          ${
            multipleIdioms
              ? `<span class="kwic-row-idiom">${escapeHtml(example.idiom)}</span>`
              : ""
          }
          <span class="kwic-row-id">${escapeHtml(example.exampleId)}</span>
          <div class="kwic-line">
            <span class="kwic-left">${escapeHtml(parts.englishLeft)}</span>
            <mark class="kwic-keyword">${escapeHtml(parts.englishKeyword)}</mark>
            <span class="kwic-right">${escapeHtml(parts.englishRight)}</span>
          </div>
          <div class="kwic-line chinese">
            <span class="kwic-left">${escapeHtml(parts.chineseLeft)}</span>
            <mark class="kwic-keyword">${escapeHtml(parts.chineseKeyword)}</mark>
            <span class="kwic-right">${escapeHtml(parts.chineseRight)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function getKwicParts(example) {
  const english = String(example.english);
  const pattern = flexibleIdiomPattern(example.idiom);
  const englishMatch = pattern?.exec(english);
  let englishLeft = "";
  let englishKeyword = example.idiom;
  let englishRight = "";

  if (englishMatch?.index !== undefined) {
    englishLeft = english.slice(0, englishMatch.index).trimEnd();
    englishKeyword = englishMatch[0];
    englishRight = english
      .slice(englishMatch.index + englishMatch[0].length)
      .trimStart();
  } else {
    const fallbackIndex = english
      .toLocaleLowerCase()
      .indexOf(example.idiom.toLocaleLowerCase());
    if (fallbackIndex >= 0) {
      englishLeft = english.slice(0, fallbackIndex).trimEnd();
      englishKeyword = english.slice(
        fallbackIndex,
        fallbackIndex + example.idiom.length,
      );
      englishRight = english
        .slice(fallbackIndex + example.idiom.length)
        .trimStart();
    } else {
      englishLeft = english;
      englishKeyword = "—";
    }
  }

  const chinese = String(example.chinese);
  const chineseSpan = example.chineseEquivalent
    ? findChineseSpan(chinese, example.chineseEquivalent)
    : null;
  if (!chineseSpan) {
    return {
      englishLeft,
      englishKeyword,
      englishRight,
      chineseLeft: chinese,
      chineseKeyword: "—",
      chineseRight: "",
    };
  }

  return {
    englishLeft,
    englishKeyword,
    englishRight,
    chineseLeft: chinese.slice(0, chineseSpan.start).trimEnd(),
    chineseKeyword: chinese.slice(chineseSpan.start, chineseSpan.end),
    chineseRight: chinese.slice(chineseSpan.end).trimStart(),
  };
}

function highlightEnglish(sentence, idiom) {
  const safeSentence = String(sentence);
  const pattern = flexibleIdiomPattern(idiom);
  if (pattern) {
    const match = safeSentence.match(pattern);
    if (match?.index !== undefined) {
      return (
        escapeHtml(safeSentence.slice(0, match.index)) +
        `<mark class="english-mark">${escapeHtml(match[0])}</mark>` +
        escapeHtml(safeSentence.slice(match.index + match[0].length))
      );
    }
  }
  return escapeHtml(safeSentence);
}

function flexibleIdiomPattern(idiom) {
  const tokens = String(idiom).trim().split(/\s+/);
  const patterns = tokens.map((token) => {
    const lower = token.toLocaleLowerCase();
    if (["someone", "somebody"].includes(lower)) {
      return "(?:[A-Za-z]+|someone|somebody)";
    }
    if (["someone's", "somebody's", "one's"].includes(lower)) {
      return "(?:[A-Za-z]+(?:['’]s)?)";
    }
    if (lower === "something") {
      return "(?:something|anything|it|this|that)";
    }
    if (["a", "an", "the"].includes(lower)) {
      return "(?:a|an|the)";
    }
    const escaped = escapeRegex(token);
    if (/^[A-Za-z]+$/.test(token) && token.length >= 3) {
      return `${escaped}(?:s|es|ed|d|ing)?`;
    }
    return escaped;
  });
  try {
    return new RegExp(patterns.join("[\\s\\-–—]+"), "i");
  } catch {
    return null;
  }
}

function highlightChinese(sentence, equivalent) {
  const safeSentence = String(sentence);
  if (!equivalent) {
    return `${escapeHtml(safeSentence)} <span class="missing-equivalent">${escapeHtml(t("noAlignedPhrase"))}</span>`;
  }
  const span = findChineseSpan(safeSentence, equivalent);
  if (!span) return escapeHtml(safeSentence);
  return (
    escapeHtml(safeSentence.slice(0, span.start)) +
    `<mark class="chinese-mark">${escapeHtml(
      safeSentence.slice(span.start, span.end),
    )}</mark>` +
    escapeHtml(safeSentence.slice(span.end))
  );
}

function findChineseSpan(sentence, equivalent) {
  const foldedSentence = foldChineseVariants(sentence);
  const foldedEquivalent = foldChineseVariants(equivalent);
  const exactIndex = foldedSentence.indexOf(foldedEquivalent);
  if (exactIndex >= 0) {
    return {
      start: exactIndex,
      end: exactIndex + foldedEquivalent.length,
    };
  }

  const sentenceEntries = Array.from(foldedSentence)
    .map((character, index) => ({ character, index }))
    .filter(({ character }) => isMeaningfulChineseCharacter(character));
  const equivalentCharacters = Array.from(foldedEquivalent).filter(
    isMeaningfulChineseCharacter,
  );
  if (!equivalentCharacters.length) return null;

  let cursor = 0;
  let start = -1;
  let end = -1;
  for (const entry of sentenceEntries) {
    if (entry.character !== equivalentCharacters[cursor]) continue;
    if (start < 0) start = entry.index;
    end = entry.index + 1;
    cursor += 1;
    if (cursor === equivalentCharacters.length) {
      const maximumSpan = equivalentCharacters.length * 3 + 8;
      return end - start <= maximumSpan ? { start, end } : null;
    }
  }
  return null;
}

function isMeaningfulChineseCharacter(character) {
  return /[\u3400-\u9fffA-Za-z0-9]/.test(character);
}

function foldChineseVariants(value) {
  const variants = {
    別: "别",
    並: "并",
    個: "个",
    們: "们",
    來: "来",
    傳: "传",
    價: "价",
    兩: "两",
    寫: "写",
    對: "对",
    將: "将",
    從: "从",
    戰: "战",
    這: "这",
    會: "会",
    氣: "气",
    為: "为",
    發: "发",
    聽: "听",
    說: "说",
    還: "还",
    進: "进",
    過: "过",
    遠: "远",
    裡: "里",
    開: "开",
    關: "关",
    點: "点",
    麼: "么",
    後: "后",
    時: "时",
    書: "书",
    國: "国",
    園: "园",
    學: "学",
    實: "实",
    親: "亲",
    覺: "觉",
    見: "见",
    話: "话",
    認: "认",
    讓: "让",
    讀: "读",
    變: "变",
    車: "车",
    軍: "军",
    錢: "钱",
    頭: "头",
    題: "题",
    風: "风",
    馬: "马",
    體: "体",
    鳥: "鸟",
    魚: "鱼",
    龍: "龙",
    臺: "台",
    灣: "湾",
    與: "与",
    萬: "万",
    葉: "叶",
    藝: "艺",
    處: "处",
    號: "号",
    裝: "装",
    視: "视",
    規: "规",
    記: "记",
    設: "设",
    訪: "访",
    評: "评",
    識: "识",
    護: "护",
    貧: "贫",
    責: "责",
    買: "买",
    費: "费",
    資: "资",
    趙: "赵",
    趕: "赶",
    跡: "迹",
    踐: "践",
    輕: "轻",
    農: "农",
    遊: "游",
    運: "运",
    達: "达",
    選: "选",
    醫: "医",
    釋: "释",
    錯: "错",
    鐘: "钟",
    鑽: "钻",
    長: "长",
    門: "门",
    陽: "阳",
    隊: "队",
    階: "阶",
    隨: "随",
    雖: "虽",
    電: "电",
    靈: "灵",
    響: "响",
    顯: "显",
    飲: "饮",
    養: "养",
    驚: "惊",
    體: "体",
    髮: "发",
    鬥: "斗",
    魚: "鱼",
    麗: "丽",
    黨: "党",
    齡: "龄",
  };
  return Array.from(String(value ?? ""), (character) =>
    variants[character] ?? character,
  ).join("");
}

function renderSuggestions(query) {
  if (!query.trim()) {
    hideSuggestions();
    return;
  }
  const matches = searchIdioms(query).slice(0, 7);
  if (!matches.length) {
    hideSuggestions();
    return;
  }
  elements.suggestions.replaceChildren();
  for (const item of matches) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion-item";
    button.innerHTML = `
      <strong>${escapeHtml(item.idiom)}</strong>
      <span>${escapeHtml(t("examples", { count: item.occurrenceCount }))}</span>
    `;
    button.addEventListener("mousedown", (event) => {
      event.preventDefault();
      state.selectedIdiom = item.idiomId;
      state.selectedEquivalent = "";
      elements.searchInput.value = item.idiom;
      elements.clearSearch.classList.add("is-visible");
      runSearch(item.idiom);
      hideSuggestions();
    });
    elements.suggestions.append(button);
  }
  elements.suggestions.hidden = false;
  elements.searchInput.setAttribute("aria-expanded", "true");
}

function hideSuggestions() {
  elements.suggestions.hidden = true;
  elements.searchInput.setAttribute("aria-expanded", "false");
}

function renderAnalyticsOverview() {
  if (!state.corpus || !elements.metricGrid) return;
  const { meta, categoryStats, topIdioms } = state.corpus;
  const coverage = Math.round(
    (meta.annotatedEquivalents / meta.totalExamples) * 100,
  );
  const metrics = [
    [t("metricIdioms"), meta.totalIdioms, t("metricIdiomsNote")],
    [t("metricExamples"), meta.totalExamples, t("metricExamplesNote")],
    [
      t("metricEquivalents"),
      meta.annotatedEquivalents,
      t("coverage", { percent: coverage }),
    ],
    [
      t("metricStrategies"),
      categoryStats.length,
      t("metricStrategiesNote"),
    ],
  ];
  elements.metricGrid.innerHTML = metrics
    .map(
      ([label, value, note]) => `
        <article class="metric-card">
          <span>${escapeHtml(label)}</span>
          <strong>${Number(value).toLocaleString("en-US")}</strong>
          <small>${escapeHtml(note)}</small>
        </article>
      `,
    )
    .join("");
  elements.vizOccurrenceCount.textContent =
    meta.totalExamples.toLocaleString("en-US");

  const maxCategory = Math.max(
    ...categoryStats.map((item) => Number(item.count)),
  );
  elements.strategyChart.innerHTML = categoryStats
    .map((item) => {
      const width = Math.max(2, (Number(item.count) / maxCategory) * 100);
      return `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(categoryLabel(item.category))}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${width}%"></span></span>
          <span class="bar-value">${item.count}</span>
        </div>
      `;
    })
    .join("");

  elements.variationList.innerHTML = topIdioms
    .slice(0, 6)
    .map(
      (item, index) => `
        <button class="variation-row" type="button" data-open-idiom="${escapeHtml(item.idiomId)}">
          <span class="variation-rank">${String(index + 1).padStart(2, "0")}</span>
          <span class="variation-name">${escapeHtml(item.idiom)}</span>
          <span class="variation-count">${escapeHtml(t("translationCount", { count: item.equivalents }))}</span>
        </button>
      `,
    )
    .join("");
}

const visualizationToolTitles = {};

function openVisualizationTool(tool) {
  state.analyticsTool = tool;
  const isGrid = tool === "grid";
  const isWordCloud = tool === "wordcloud";
  const isPieChart = tool === "pie";
  const isNightingale = tool === "nightingale";
  const isSunburst = tool === "sunburst";
  const isPlaceholder = Boolean(visualizationToolTitles[tool]);
  elements.analyticsOverview.hidden = !isGrid;
  elements.vizLauncher.hidden = !isGrid;
  elements.wordCloudTool.hidden = !isWordCloud;
  elements.pieChartTool.hidden = !isPieChart;
  elements.nightingaleChartTool.hidden = !isNightingale;
  elements.sunburstChartTool.hidden = !isSunburst;
  elements.visualizationPlaceholder.hidden = !isPlaceholder;
  if (isWordCloud) {
    renderWordCloud();
  }
  if (isPieChart) {
    renderSemanticPieChart();
  }
  if (isNightingale) {
    renderNightingaleChart();
  }
  if (isSunburst) {
    state.sunburstMode = "all";
    state.sunburstItems = null;
    renderSunburst();
  }
  if (isPlaceholder) {
    elements.placeholderToolTitle.textContent = visualizationToolTitles[tool];
  }
  if (!isGrid) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

const wordCloudStopwords = new Set(
  `
  a an the to of in on at by for from with and or nor but as than then so if
  whether that this these those there here it its itself they them their theirs
  you your yours yourself yourselves we us our ours ourselves he him his himself
  she her hers herself i me my mine myself who whom whose which what whatever
  someone somebody something someone's somebody's one one's all not no
  am is are was were be been being have has had having do does did doing done
  can could may might must shall should will would don't dont
  `.split(/\s+/),
);

function renderWordCloud() {
  if (!state.corpus || !elements.wordCloudStage) return;
  const wordCounts = new Map();
  for (const idiom of state.corpus.idioms) {
    const words = [
      ...new Set(
        tokenizedEnglish(idiom.idiom).filter(
          (word) => word.length > 1 && !wordCloudStopwords.has(word),
        ),
      ),
    ];
    for (const word of words) {
      wordCounts.set(word, (wordCounts.get(word) ?? 0) + 1);
    }
  }
  const sorted = [...wordCounts.entries()]
    .map(([text, count]) => ({ text, count }))
    .sort(
      (left, right) =>
        right.count - left.count || left.text.localeCompare(right.text),
    )
    .slice(0, 30);
  elements.wordCloudIdiomCount.textContent = String(
    state.corpus.idioms.length,
  );
  elements.wordCloudSummary.textContent = t("wordCloudSummary", {
    terms: sorted.length,
    idioms: state.corpus.idioms.length,
  });

  const width = Math.max(elements.wordCloudStage.clientWidth, 560);
  const height = width < 620 ? 430 : Math.min(620, Math.max(520, width * 0.54));
  elements.wordCloudStage.style.height = `${height}px`;
  elements.wordCloudStage.replaceChildren();
  const random = seededRandom(20261210);
  const center = { x: width / 2, y: height / 2 };
  const occupied = [];
  const fragment = document.createDocumentFragment();

  sorted.forEach((entry, index) => {
    const rankRatio = index / Math.max(sorted.length - 1, 1);
    const size = 54 - rankRatio * 38;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `cloud-term cloud-tone-${index % 5}`;
    button.dataset.cloudQuery = entry.text;
    button.style.setProperty("--cloud-size", `${size.toFixed(1)}px`);
    button.title = `${entry.text} · ${entry.count}`;
    button.setAttribute(
      "aria-label",
      `${entry.text}, ${entry.count}`,
    );
    button.textContent = entry.text;
    button.style.visibility = "hidden";
    fragment.append(button);
  });
  elements.wordCloudStage.replaceChildren(fragment);

  const buttons = [...elements.wordCloudStage.querySelectorAll(".cloud-term")];
  buttons.forEach((button, index) => {
    const size = Number.parseFloat(
      button.style.getPropertyValue("--cloud-size"),
    );
    const measured = button.getBoundingClientRect();
    const box = {
      width: Math.min(Math.max(measured.width + 14, 28), width - 28),
      height: size * 1.18 + 10,
    };
    const radialFactor =
      index === 0 ? 0 : Math.sqrt(index / Math.max(buttons.length - 1, 1));
    let position = {
      x: center.x,
      y: center.y,
      angle: 0,
    };

    if (index > 0) {
      for (let attempt = 0; attempt < 260; attempt += 1) {
        const angleRadians =
          index * 2.3999632297 +
          (random() - 0.5) * 0.52 +
          attempt * 0.173;
        const radiusBump = Math.floor(attempt / 18) * 0.025;
        const radius = Math.min(radialFactor + radiusBump, 1);
        const x = clamp(
          center.x + Math.cos(angleRadians) * width * 0.44 * radius,
          box.width / 2 + 12,
          width - box.width / 2 - 12,
        );
        const y = clamp(
          center.y + Math.sin(angleRadians) * height * 0.41 * radius,
          box.height / 2 + 12,
          height - box.height / 2 - 12,
        );
        const collides = occupied.some(
          (other) =>
            Math.abs(x - other.x) <
              (box.width + other.width) / 2 + 6 &&
            Math.abs(y - other.y) <
              (box.height + other.height) / 2 + 5,
        );
        if (!collides) {
          position = {
            x,
            y,
            angle: (random() - 0.5) * 24,
          };
          break;
        }
      }
    }

    button.style.left = `${position.x}px`;
    button.style.top = `${position.y}px`;
    button.style.setProperty("--cloud-angle", `${position.angle}deg`);
    button.style.visibility = "visible";
    occupied.push({
      x: position.x,
      y: position.y,
      width: box.width,
      height: box.height,
    });
  });
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let mixed = value;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

const semanticCategoryColors = [
  "#6E431B",
  "#A36A25",
  "#C8943D",
  "#E0BD69",
  "#8A7936",
  "#527562",
  "#9A6650",
  "#716F65",
  "#C9855C",
  "#7C6444",
  "#8DA37A",
  "#B7A68C",
];

function renderSemanticPieChart() {
  if (!state.semanticCategories || !elements.semanticPieChart) return;
  const total = state.semanticCategories.meta.totalIdioms;
  const allCategories = state.semanticCategories.categories;
  const categories = [...allCategories]
    .filter((item) => item.count > 0)
    .sort(
      (left, right) =>
        right.count - left.count ||
        left.category.localeCompare(right.category),
    );
  const colorByCategory = new Map();
  categories.forEach((item, index) => {
    colorByCategory.set(
      item.category,
      semanticCategoryColors[index % semanticCategoryColors.length],
    );
  });

  elements.pieTotalIdioms.textContent = String(total);
  const svgNamespace = "http://www.w3.org/2000/svg";
  elements.semanticPieChart.replaceChildren();
  elements.semanticPieChart.setAttribute(
    "aria-label",
    `${t("semanticCategories")}: ${total} ${t("idioms")}`,
  );
  const center = 210;
  const radius = 158;
  let startAngle = -Math.PI / 2;

  for (const item of categories) {
    const sliceAngle = (item.count / total) * Math.PI * 2;
    const endAngle = startAngle + sliceAngle;
    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(endAngle);
    const y2 = center + radius * Math.sin(endAngle);
    const largeArc = sliceAngle > Math.PI ? 1 : 0;
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute(
      "d",
      `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
    );
    path.setAttribute("fill", colorByCategory.get(item.category));
    path.setAttribute("stroke", "#fffaf0");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("class", "pie-slice");
    const title = document.createElementNS(svgNamespace, "title");
    title.textContent = `${item.category}: ${item.count} (${item.percentage.toFixed(1)}%)`;
    path.append(title);
    elements.semanticPieChart.append(path);

    if (item.percentage >= 4) {
      const labelAngle = startAngle + sliceAngle / 2;
      const labelRadius = radius * 0.68;
      const label = document.createElementNS(svgNamespace, "text");
      label.setAttribute(
        "x",
        String(center + labelRadius * Math.cos(labelAngle)),
      );
      label.setAttribute(
        "y",
        String(center + labelRadius * Math.sin(labelAngle)),
      );
      label.setAttribute("class", "pie-percentage-label");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("dominant-baseline", "middle");
      label.textContent = `${item.percentage.toFixed(1)}%`;
      elements.semanticPieChart.append(label);
    }
    startAngle = endAngle;
  }

  elements.pieLegend.innerHTML = categories
    .map(
      (item) => `
        <div class="pie-legend-item">
          <span class="pie-color" style="background:${colorByCategory.get(item.category)}"></span>
          <span class="pie-category">${escapeHtml(item.category)}</span>
          <strong>${item.count}</strong>
          <span>${item.percentage.toFixed(1)}%</span>
        </div>
      `,
    )
    .join("");

  elements.pieDataBody.innerHTML = allCategories
    .map((item) => {
      const color = colorByCategory.get(item.category) ?? "#D8D3C8";
      return `
        <tr class="${item.count === 0 ? "is-empty" : ""}">
          <td><span class="pie-color" style="background:${color}"></span>${escapeHtml(item.category)}</td>
          <td>${item.count}</td>
          <td>${item.percentage.toFixed(1)}%</td>
        </tr>
      `;
    })
    .join("");
}

function renderNightingaleChart() {
  if (!state.idiomStructures || !elements.nightingaleChart) return;
  const meta = state.idiomStructures.meta;
  const categories = [...state.idiomStructures.categories].sort(
    (left, right) =>
      right.count - left.count ||
      left.category.localeCompare(right.category),
  );
  const colors = [
    "#6E431B",
    "#A36A25",
    "#C8943D",
    "#8A7936",
    "#527562",
    "#9A6650",
  ];
  const colorByCategory = new Map(
    categories.map((item, index) => [
      item.category,
      colors[index % colors.length],
    ]),
  );
  const svgNamespace = "http://www.w3.org/2000/svg";
  const center = 230;
  const maxRadius = 173;
  const minimumRadius = 22;
  const maxCount = Math.max(...categories.map((item) => item.count), 1);
  const sectorAngle = (Math.PI * 2) / categories.length;

  elements.roseTotalIdioms.textContent = String(meta.totalIdioms);
  elements.roseExamplesSummary.textContent = t("structureSummary", {
    idioms: meta.totalIdioms,
    examples: meta.totalExamples,
  });
  elements.nightingaleChart.replaceChildren();
  elements.nightingaleChart.setAttribute(
    "aria-label",
    `${t("syntacticStructures")}: ${meta.totalIdioms} ${t("idioms")}`,
  );

  for (const ratio of [0.25, 0.5, 0.75, 1]) {
    const circle = document.createElementNS(svgNamespace, "circle");
    circle.setAttribute("cx", String(center));
    circle.setAttribute("cy", String(center));
    circle.setAttribute("r", String(maxRadius * ratio));
    circle.setAttribute("class", "rose-grid");
    elements.nightingaleChart.append(circle);
  }
  for (let index = 0; index < categories.length; index += 1) {
    const angle = -Math.PI / 2 + sectorAngle * index;
    const line = document.createElementNS(svgNamespace, "line");
    line.setAttribute("x1", String(center));
    line.setAttribute("y1", String(center));
    line.setAttribute(
      "x2",
      String(center + Math.cos(angle) * maxRadius),
    );
    line.setAttribute(
      "y2",
      String(center + Math.sin(angle) * maxRadius),
    );
    line.setAttribute("class", "rose-axis");
    elements.nightingaleChart.append(line);
  }

  categories.forEach((item, index) => {
    const start = -Math.PI / 2 + sectorAngle * index;
    const end = start + sectorAngle - 0.012;
    const radius =
      minimumRadius + (item.count / maxCount) * (maxRadius - minimumRadius);
    const x1 = center + Math.cos(start) * radius;
    const y1 = center + Math.sin(start) * radius;
    const x2 = center + Math.cos(end) * radius;
    const y2 = center + Math.sin(end) * radius;
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute(
      "d",
      `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`,
    );
    path.setAttribute("fill", colorByCategory.get(item.category));
    path.setAttribute("class", "rose-sector");
    const title = document.createElementNS(svgNamespace, "title");
    title.textContent = `${item.category}: ${item.count} (${item.percentage.toFixed(1)}%)`;
    path.append(title);
    elements.nightingaleChart.append(path);
  });

  elements.roseLegend.innerHTML = categories
    .map(
      (item) => `
        <div class="rose-legend-item">
          <span class="pie-color" style="background:${colorByCategory.get(item.category)}"></span>
          <span class="pie-category">${escapeHtml(item.category)}</span>
          <strong>${item.count}</strong>
          <span>${item.percentage.toFixed(1)}%</span>
        </div>
      `,
    )
    .join("");
  elements.roseDataBody.innerHTML = categories
    .map(
      (item) => `
        <tr>
          <td><span class="pie-color" style="background:${colorByCategory.get(item.category)}"></span>${escapeHtml(item.category)}</td>
          <td>${item.count}</td>
          <td>${item.percentage.toFixed(1)}%</td>
          <td>${item.averageExamples.toFixed(1)}</td>
        </tr>
      `,
    )
    .join("");
}

const sunburstStructureColors = {
  动词短语型: "#6e431b",
  介词短语型: "#a36a25",
  名词短语型: "#c8943d",
  形容词短语型: "#8a7936",
  "从句/句子型": "#527562",
  "其他/无法归入上述类型": "#9a6650",
};

function shuffleItems(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }
  return shuffled;
}

function buildSunburstTree(items) {
  const grouped = new Map();
  for (const item of items) {
    if (!grouped.has(item.structureType)) {
      grouped.set(item.structureType, new Map());
    }
    const semantics = grouped.get(item.structureType);
    if (!semantics.has(item.semanticCategory)) {
      semantics.set(item.semanticCategory, []);
    }
    semantics.get(item.semanticCategory).push(item);
  }
  return [...grouped.entries()]
    .sort(
      ([left], [right]) =>
        state.sunburstData.meta.structureOrder.indexOf(left) -
        state.sunburstData.meta.structureOrder.indexOf(right),
    )
    .map(([structureType, semantics]) => ({
      name:
        structureType === "其他/无法归入上述类型"
          ? "其他"
          : structureType,
      itemStyle: { color: sunburstStructureColors[structureType] },
      children: [...semantics.entries()]
        .sort(
          ([left], [right]) =>
            state.sunburstData.meta.semanticOrder.indexOf(left) -
            state.sunburstData.meta.semanticOrder.indexOf(right),
        )
        .map(([semanticCategory, idioms]) => ({
          name: semanticCategory,
          children: shuffleItems(idioms).map((idiom) => ({
            name: idiom.englishIdiom,
            value: 1,
          })),
        })),
    }));
}

function sunburstTooltip(params) {
  const pathNames = (params.treePathInfo ?? [])
    .map((item) => item.name)
    .filter((name) => name && name !== "root");
  return `${pathNames.join(" / ")}<br>${t("idiomCountLabel")}：${params.value ?? 0}`;
}

function renderSunburst() {
  if (!state.sunburstData || !elements.sunburstChart) return;
  const items =
    state.sunburstItems ??
    state.sunburstData.detail;
  const tree = buildSunburstTree(items);
  const statusKey =
    state.sunburstMode === "random"
      ? "randomIdiomsStatus"
      : state.sunburstMode === "stratified"
        ? "stratifiedIdiomsStatus"
        : "allIdiomsStatus";
  elements.sunburstStatus.textContent = t(statusKey, {
    count: items.length,
  });

  if (!state.sunburstChartInstance) {
    if (typeof echarts === "undefined") {
      elements.sunburstChart.textContent =
        "ECharts could not be loaded.";
      return;
    }
    state.sunburstChartInstance = echarts.init(elements.sunburstChart);
  }

  const centerCaption =
    state.sunburstMode === "all"
      ? t("sunburstAllSample")
      : t("sunburstRandomSample");
  const darkTheme = state.theme === "dark";
  state.sunburstChartInstance.setOption(
    {
      animationDurationUpdate: 550,
      tooltip: {
        trigger: "item",
        confine: true,
        backgroundColor: "rgba(35, 25, 13, 0.94)",
        borderColor: "#b98a3c",
        textStyle: { color: "#fff9e8", fontSize: 12 },
        formatter: sunburstTooltip,
      },
      graphic: [
        {
          type: "text",
          left: "center",
          top: "middle",
          silent: true,
          style: {
            text: `${centerCaption}\n${items.length} ${t("idioms")}`,
            textAlign: "center",
            fill: darkTheme ? "#f1e4c8" : "#49341d",
            fontSize: 12,
            fontWeight: 700,
            lineHeight: 20,
          },
        },
      ],
      series: [
        {
          type: "sunburst",
          data: tree,
          radius: ["11%", "96%"],
          center: ["50%", "50%"],
          sort: null,
          nodeClick: "rootToNode",
          itemStyle: {
            borderColor: darkTheme ? "#111a27" : "#fff8e8",
            borderWidth: 2,
          },
          emphasis: { focus: "ancestor" },
          levels: [
            {},
            {
              r0: "11%",
              r: "31%",
              label: {
                rotate: 0,
                color: "#fffdf4",
                fontSize: 12,
                fontWeight: 700,
              },
            },
            {
              r0: "31%",
              r: "60%",
              label: {
                rotate: 0,
                color: darkTheme ? "#eee6d8" : "#2a2115",
                fontSize: 9,
              },
            },
            {
              r0: "60%",
              r: "92%",
              label: {
                rotate: "radial",
                color: darkTheme ? "#ddd5c8" : "#302516",
                fontSize: 8,
                minAngle: 2,
              },
            },
          ],
        },
      ],
    },
    true,
  );
  state.sunburstChartInstance.resize();
}

async function submitFeedback(event) {
  event.preventDefault();
  const button = elements.feedbackForm.querySelector("button[type='submit']");
  const formData = new FormData(elements.feedbackForm);
  const payload = Object.fromEntries(formData.entries());
  button.disabled = true;
  button.textContent = t("sending");
  try {
    const response = await fetch("./api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Feedback request failed: ${response.status}`);
    }
    elements.feedbackForm.reset();
    showToast(t("feedbackSuccess"));
  } catch (error) {
    console.error(error);
    showToast(t("feedbackFailure"));
  } finally {
    button.disabled = false;
    button.textContent = t("sendFeedback");
  }
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 3200);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

init();
