export interface Translations {
  // Common
  common: {
    loading: string;
    error: string;
    retry: string;
    cancel: string;
    save: string;
    delete: string;
    show: string;
    hide: string;
    search: string;
    go: string;
    close: string;
    back: string;
    tryAgain: string;
    noData: string;
    somethingWentWrong: string;
    unexpectedError: string;
    verified: string;
    liveData: string;
    demoData: string;
    mixedData: string;
    low: string;
    medium: string;
    high: string;
    all: string;
    pending: string;
    snoozed: string;
    dismissed: string;
    active: string;
    paused: string;
    details: string;
    compare: string;
    remove: string;
    ticker: string;
    sector: string;
    price: string;
    risk: string;
    trend: string;
    more: string;
    success: string;
    partial: string;
    manual: string;
    hourlyLabel: string;
    nMore: string;
    created: string;
    updated: string;
    skipped: string;
    noResults: string;
    networkError: string;
    failedToCreate: string;
  };
  // Data-level value translations (API enums → display)
  dataValues: {
    // priority
    priorityHigh: string;
    priorityMedium: string;
    priorityLow: string;
    // status
    statusActive: string;
    statusPaused: string;
    statusSuccess: string;
    statusError: string;
    statusPartial: string;
    statusRunning: string;
    // audit
    auditPass: string;
    auditWarn: string;
    auditFail: string;
    auditPending: string;
    // trigger types
    triggerRiskChange: string;
    triggerEventWindow: string;
    triggerAnyChange: string;
    // frequency
    freqManual: string;
    freqHourly: string;
    // sectors
    sectorTechnology: string;
    sectorCommunicationServices: string;
    sectorConsumerDiscretionary: string;
    sectorHealthcare: string;
    sectorFinancials: string;
    sectorEnergy: string;
    sectorIndustrials: string;
    sectorConsumerStaples: string;
    sectorMaterials: string;
    sectorRealEstate: string;
    sectorUtilities: string;
    sectorIndexFund: string;
    sectorLeveragedETF: string;
    // risk level
    riskHigh: string;
    riskMedium: string;
    riskLow: string;
    // risk trend
    trendRising: string;
    trendStable: string;
    trendFalling: string;
  };
  // Risk score bands
  riskScore: {
    tooltip: string;
    stable: string;
    watch: string;
    critical: string;
  };
  // Demo mode
  demo: {
    banner: string;
    aboutTitle: string;
    aboutLine1: string;
    aboutLine2: string;
  };
  // Simplified plan
  plan: {
    title: string;
    riskStyleLabel: string;
    horizonLabel: string;
    helper: string;
    advancedTitle: string;
    advancedDesc: string;
    // Risk style options (reuse onboarding labels)
    conservative: string;
    conservativeDesc: string;
    balanced: string;
    balancedDesc: string;
    aggressive: string;
    aggressiveDesc: string;
    // Horizon options
    short: string;
    shortDesc: string;
    medium: string;
    mediumDesc: string;
    long: string;
    longDesc: string;
    // Risk style influence notes (shown in task cards)
    conservativeNote: string;
    aggressiveNote: string;
  };
  // Onboarding
  onboarding: {
    step1Title: string;
    step1Subtitle: string;
    step1MinHint: string;
    step1Search: string;
    step2Title: string;
    step2Subtitle: string;
    conservative: string;
    conservativeDesc: string;
    balanced: string;
    balancedDesc: string;
    aggressive: string;
    aggressiveDesc: string;
    step3Title: string;
    step3Summary: string;
    step3Button: string;
    step3Running: string;
    next: string;
    back: string;
    skip: string;
  };
  // Nav / Layout
  nav: {
    home: string;
    missions: string;
    inbox: string;
    watchlist: string;
    compare: string;
    portfolio: string;
    settings: string;
    menu: string;
    toggleMenu: string;
    appName: string;
    jumpToTicker: string;
    searchTicker: string;
  };
  // Disclaimer
  disclaimer: {
    text: string;
    dismiss: string;
  };
  // Risk badges
  riskBadge: {
    low: string;
    medium: string;
    high: string;
  };
  // Trend badges
  trendBadge: {
    rising: string;
    stable: string;
    improving: string;
  };
  // Sentiment
  sentiment: {
    bullish: string;
    bearish: string;
    neutral: string;
  };
  // Importance
  importance: {
    high: string;
    medium: string;
    low: string;
  };
  // Home page
  home: {
    title: string;
    subtitle: string;
    heroDisclaimer: string;
    tryExample: string;
    mcOffline: string;
    checkMissions: string;
    todaysPriorities: string;
    viewAll: string;
    live: string;
    demo: string;
    riskLabel: string;
    stressMonitoring: string;
    stressEmpty: string;
    marketPreview: string;
    discoverStocks: string;
    watching: string;
    watch: string;
    recentlyViewed: string;
    activeMissions: string;
    manage: string;
    tickers: string;
    recentRuns: string;
    scanned: string;
    created: string;
    notAvailable: string;
    // PRD: conversational task cards
    viewDetails: string;
    nothingToWorry: string;
    inboxSummary: string;
    goToInbox: string;
    // PRD: renderRiskNowLine
    riskHighRising: string;
    riskHighStable: string;
    riskMediumStable: string;
    riskMediumRising: string;
    riskLow: string;
    // PRD: renderWhyTodayLine
    whyHighRising: string;
    whyMediumRising: string;
    whyLowMinor: string;
    whyEventWindow: string;
    whyDefault: string;
  };
  // Missions page
  missions: {
    title: string;
    subtitle: string;
    newMission: string;
    createMission: string;
    loadingMissions: string;
    failedToLoad: string;
    noMissions: string;
    createFirst: string;
    customScope: string;
    watchlistScope: string;
    running: string;
    runNow: string;
    // Pipeline steps
    stepScan: string;
    stepRisk: string;
    stepBrief: string;
    stepPriority: string;
    stepAudit: string;
    stepWrite: string;
    runComplete: string;
    runFailed: string;
    lastRun: string;
    scannedLabel: string;
    createdLabel: string;
    updatedLabel: string;
    skippedLabel: string;
    pauseMission: string;
    resumeMission: string;
    deleteMission: string;
    deleteConfirm: string;
    viewInboxAlerts: string;
    fromMissionPrefix: string;
    missionPageDesc: string;
    inboxPageDesc: string;
    homeMonitoringNote: string;
    triggerRiskUp: string;
    triggerEventWindow: string;
    triggerAnyChange: string;
  };
  // Mission create form
  missionForm: {
    missionName: string;
    namePlaceholder: string;
    scope: string;
    customTickers: string;
    myWatchlist: string;
    tickerPlaceholder: string;
    watchlistEmpty: string;
    triggerWhen: string;
    riskIncrease: string;
    riskIncreaseDesc: string;
    eventWindow: string;
    eventWindowDesc: string;
    anyChange: string;
    anyChangeDesc: string;
    runFrequency: string;
    manualOnly: string;
    manualOnlyDesc: string;
    hourly: string;
    hourlyDesc: string;
    enterTicker: string;
    watchlistEmptyError: string;
    selectTrigger: string;
    creating: string;
    create: string;
  };
  // Inbox page
  inbox: {
    title: string;
    subtitle: string;
    loadingTasks: string;
    noPending: string;
    noSnoozed: string;
    noDismissed: string;
    noTasks: string;
    showing: string;
    of: string;
    tasks: string;
    otherReminders: string;
  };
  // Task Card
  taskCard: {
    score: string;
    was: string;
    riskLabel: string;
    trendLabel: string;
    viewDetail: string;
    snooze: string;
    snoozedLabel: string;
    dismiss: string;
  };
  // Task Context Banner
  taskBanner: {
    whySurfaced: string;
    priority: string;
    fromMission: string;
    snoozeUntilTomorrow: string;
    dismiss: string;
    backToInbox: string;
    failedTo: string;
    pleaseTryAgain: string;
    snoozedUntilTomorrow: string;
    dismissedLabel: string;
  };
  // Stock Detail
  stock: {
    pricePerformance: string;
    oneDay: string;
    oneDayReturn: string;
    fiveDay: string;
    fiveDayReturn: string;
    oneMonth: string;
    oneMonthReturn: string;
    oneYear: string;
    oneYearReturn: string;
    inWatchlist: string;
    addToWatchlist: string;
    inPortfolio: string;
    addToPortfolio: string;
    setAlert: string;
    updated: string;
    runningAgents: string;
    analyzingTitle: string;
    analyzingProgress: string;
    analyzingCurrentStep: string;
    // TL;DR card
    tldrHighRising: string;
    tldrHighStable: string;
    tldrMediumRising: string;
    tldrMediumStable: string;
    tldrLow: string;
    tldrActionHigh: string;
    tldrActionMedium: string;
    tldrActionLow: string;
    tldrBasis: string;
    // Source-aware CTA
    ctaBackToInbox: string;
    ctaBackToPortfolio: string;
    ctaSetAlert: string;
    // Accordion sections
    sectionOverview: string;
    sectionBrief: string;
    sectionResearch: string;
    sectionResearchPreview: string;
    sectionQuant: string;
    sectionPipeline: string;
  };
  // Portfolio page summary
  portfolioSummary: {
    allSteady: string;
    someNeedAttention: string;
    ctaInbox: string;
    ctaCreateMission: string;
  };
  // Summary Strip
  summaryStrip: {
    now: string;
    whyStandsOut: string;
    whatNeedsChecking: string;
    withAbnormalPrice: string;
    riskTrendRising: string;
    abnormalMoveDetected: string;
    bearishEvents: string;
    upcomingEvent: string;
    weekendGapExposure: string;
    normalMonitoring: string;
    reviewRiskBefore: string;
    on: string;
    watchEventUpdates: string;
    assessWhether: string;
    risingRiskTrend: string;
    currentRiskLevel: string;
    isStabilizing: string;
    noImmediateAction: string;
  };
  // Score Context
  scoreContext: {
    title: string;
    riskRemains: string;
    ratherThanHigh: string;
    longerTermImproving: string;
    signalsWithinRange: string;
    monitoringElevated: string;
    theUpcoming: string;
    couldShiftScore: string;
    overallRiskLow: string;
    createsWeekendExposure: string;
    protocolAddressesGap: string;
    riskMediumOverall: string;
    risingTrendNegativeEvents: string;
  };
  // Risk Module
  riskModule: {
    title: string;
    dataWindow: string;
    keyMetrics: string;
    volatility1Y: string;
    volatility1YTip: string;
    maxDrawdown1Y: string;
    maxDrawdown1YTip: string;
    volShift: string;
    volShiftTip: string;
    negNews7d: string;
    negNews7dTip: string;
    riskScore: string;
    abnormalMove: string;
    abnormalMoveTip: string;
    scoreFactorVol: string;
    scoreFactorDrawdown: string;
    scoreFactorNews: string;
    scoreFactorAnomaly: string;
  };
  // Risk Trend
  riskTrend: {
    title: string;
    trend7d: string;
    trend30d: string;
  };
  // Risk Protocol
  riskProtocol: {
    title: string;
    analystReview: string;
    helperText: string;
    contextActive: string;
    conservativeSensitivity: string;
    aggressiveSensitivity: string;
    focusSector: string;
    whyProtocolApplies: string;
    triggerBasis: string;
    analystReviewBefore: string;
    suggestedAction: string;
    nextReview: string;
    optionalGuidance: string;
    guardrail: string;
    contextImpact: string;
  };
  // What Changed
  whatChanged: {
    title: string;
    helperText: string;
    noChanges: string;
    changes: string;
    riskScore: string;
    newsEvent: string;
    priceMove: string;
    volatility: string;
    regulatory: string;
    analyst: string;
    summary7d: string;
  };
  // Time Sensitive Signals
  timeSignals: {
    title: string;
    helperText: string;
    helperTextWithReview: string;
    noSignals: string;
    signals: string;
    deadline: string;
  };
  // Prioritized News
  news: {
    title: string;
    helperText: string;
    noEvents: string;
    events: string;
    top: string;
    topEvent: string;
    secondary: string;
    background: string;
    alsoCritical: string;
    secondaryEvents: string;
    backgroundNoise: string;
    whyItMatters: string;
  };
  // Research Brief
  researchBrief: {
    title: string;
    signal: string;
    collapse: string;
    expand: string;
    helperText: string;
    demoContent: string;
    cached: string;
    thesis: string;
    planContext: string;
    topRisk: string;
    risks: string;
    topCatalyst: string;
    catalysts: string;
    humanReview: string;
    humanReviewDetail: string;
    tapToExpand: string;
    guardrail: string;
    shortTermHorizon: string;
    longTermHorizon: string;
    conservativeMonitoring: string;
    longTermCompounder: string;
    restrictedSector: string;
    excludedTicker: string;
  };
  // Research Summary
  researchSummary: {
    title: string;
    dataConfidence: string;
    highConfidence: string;
    mediumConfidence: string;
    lowConfidence: string;
    confidenceNote: string;
    businessOverview: string;
    performanceSnapshot: string;
    newsEvents: string;
  };
  // Set Alert Drawer
  alertDrawer: {
    setAlert: string;
    condition: string;
    threshold: string;
    saveAlert: string;
    alertSaved: string;
    riskHigh: string;
    riskRising: string;
    dailyDrop: string;
    bearishCount: string;
    highImportanceBearish: string;
    na: string;
  };
  // Agent Status Panel
  agentPanel: {
    systemView: string;
    demoArchitecture: string;
    agentsComplete: string;
    complete: string;
    progress: string;
    disclosure: string;
    orchestratorLabel: string;
    orchestratorRole: string;
    financialLabel: string;
    financialRole: string;
    newsLabel: string;
    newsRole: string;
    quantLabel: string;
    quantRole: string;
    riskEngineLabel: string;
    riskEngineRole: string;
    alertEvalLabel: string;
    alertEvalRole: string;
    waiting: string;
    running: string;
    completeStatus: string;
    errorStatus: string;
    input: string;
    output: string;
    handoff: string;
    fallback: string;
  };
  // Watchlist page
  watchlistPage: {
    title: string;
    stocksTracked: string;
    emptyMessage: string;
    loadingMessage: string;
    watchedStocks: string;
    allFilter: string;
    highRiskFilter: string;
    risingRiskFilter: string;
    bearishNewsFilter: string;
    sort: string;
    sortRiskLevel: string;
    sortPerformance: string;
    sortLastUpdated: string;
    noMatch: string;
    topNews: string;
    oneDayCol: string;
    fiveDayCol: string;
    // Market status
    marketOpen: string;
    preMarket: string;
    afterHours: string;
    marketClosed: string;
    dataAsOf: string;
    // Undo remove
    removedUndo: string;
    undo: string;
    // Filter count
    filterCount: string;
    // Events & volume
    earningsIn: string;
    eventIn: string;
    tomorrow: string;
    today: string;
    daysAway: string;
    highVolume: string;
    // Grouping
    groupBySector: string;
    sevenDayCol: string;
    // Add stock
    addStock: string;
    addPlaceholder: string;
    alreadyAdded: string;
    addedTicker: string;
    tickerNotFound: string;
    // Pre/after market
    preMarketCol: string;
    afterHoursCol: string;
    // Display toggle
    showAbsolute: string;
    showPercent: string;
    // Drag & batch
    sortCustom: string;
    selectedCount: string;
    batchRemove: string;
    batchCompare: string;
    batchRemoved: string;
    clearSelection: string;
    // Control bar restructured
    groupNone: string;
    groupSector: string;
    groupLabel: string;
    sortLabel: string;
  };
  // Compare page
  comparePage: {
    title: string;
    subtitle: string;
    addPlaceholder: string;
    quickAdd: string;
    maxReached: string;
    comparing: string;
    comparison: string;
    addStocks: string;
    emptyHint: string;
    groupFundamentals: string;
    groupPerformance: string;
    groupRisk: string;
    groupNews: string;
    metric: string;
    sectorRow: string;
    priceRow: string;
    oneMonthReturn: string;
    oneYearReturn: string;
    volatility1Y: string;
    maxDrawdown1Y: string;
    riskLevel: string;
    riskTrendRow: string;
    riskScoreRow: string;
    highImportanceNews: string;
    bearishNews: string;
    marketCap: string;
    peRatio: string;
    eps: string;
    // tooltips
    tooltipSector: string;
    tooltipPrice: string;
    tooltipOneMonth: string;
    tooltipOneYear: string;
    tooltipVolatility: string;
    tooltipMaxDrawdown: string;
    tooltipRiskLevel: string;
    tooltipRiskTrend: string;
    tooltipRiskScore: string;
    tooltipHighNews: string;
    tooltipBearishNews: string;
    tooltipMarketCap: string;
    tooltipPeRatio: string;
    tooltipEps: string;
  };
  // Portfolio page
  portfolioPage: {
    title: string;
    holdings: string;
    equalWeight: string;
    emptyMessage: string;
    loadingMessage: string;
    riskDistribution: string;
    sectorAggregation: string;
    holdingsTitle: string;
    noHoldings: string;
    weight: string;
    topNews: string;
    totalStocks: string;
    highRisk: string;
    mediumRisk: string;
    lowRisk: string;
    avgRiskScore: string;
    activeAlerts: string;
    noSectorData: string;
    avgScore: string;
    avgRisk: string;
    bearishDensity: string;
    watchLabel: string;
    otherHoldings: string;
    advancedAnalysis: string;
  };
  // Settings page
  settingsPage: {
    title: string;
    subtitle: string;
    alerts: string;
    investmentPlan: string;
    systemQuality: string;
    showcase: string;
  };
  // Evidence Block
  evidence: {
    evidence: string;
    analystReviewSuggested: string;
    highLabel: string;
    mediumLabel: string;
    lowLabel: string;
  };
  // Why Now
  whyNow: {
    whyThisSurfaced: string;
  };
  // Market Stress Panel
  stressPanel: {
    title: string;
    emptyCompact: string;
    helperCompact: string;
    helperFull: string;
    contextLabel: string;
    riskRising: string;
    abnormalMove: string;
    bearishEvent: string;
    weekendExposure: string;
    eventExposure: string;
    riskRisingTooltip: string;
    abnormalMoveTooltip: string;
    bearishEventTooltip: string;
    weekendTooltip: string;
    eventTooltip: string;
    urgent: string;
    elevated: string;
    watchLevel: string;
    whySurfaced: string;
    focusSector: string;
    watchlistBtn: string;
    reviewBefore: string;
  };
  // Drift Module
  drift: {
    title: string;
    onPlan: string;
    minorDrift: string;
    materialDrift: string;
    concentration: string;
    sectorLimit: string;
    cashFloor: string;
    restricted: string;
    excluded: string;
    ruleBreaches: string;
    target: string;
    current: string;
    driftCol: string;
    cash: string;
    rebalanceDraft: string;
    suggestions: string;
    review: string;
    allWithinPlan: string;
    driftDisclaimer: string;
    helper: string;
    expandDetail: string;
    collapseDetail: string;
    summaryMaterial: string;
    summaryMinor: string;
    guardrailText: string;
  };
  // Investor Context Panel strings
  investorPanel: {
    monitoringPrefs: string;
    prefsSubtitle: string;
    riskSensitivity: string;
    conservative: string;
    conservativeDesc: string;
    moderate: string;
    moderateDesc: string;
    aggressive: string;
    aggressiveDesc: string;
    investmentHorizon: string;
    shortTerm: string;
    shortTermDesc: string;
    mediumTerm: string;
    mediumTermDesc: string;
    longTerm: string;
    longTermDesc: string;
    playbookStyle: string;
    eventDriven: string;
    eventDrivenDesc: string;
    longTermCompounder: string;
    longTermCompounderDesc: string;
    conservativeMonitor: string;
    conservativeMonitorDesc: string;
    reviewCadence: string;
    dailyReview: string;
    dailyReviewDesc: string;
    weeklyReview: string;
    weeklyReviewDesc: string;
    eventDrivenReview: string;
    eventDrivenReviewDesc: string;
    focusSectors: string;
    focusSectorsDesc: string;
    mutedTickers: string;
    mutedTickersDesc: string;
    enterTicker: string;
    add: string;
    noTickersMuted: string;
    investmentPlan: string;
    investmentPlanDesc: string;
    targetAllocations: string;
    targetAllocationsDesc: string;
    totalAllocated: string;
    unallocated: string;
    portfolioRules: string;
    maxSingleStock: string;
    maxSectorWeight: string;
    cashMinimum: string;
    restrictedSectors: string;
    restrictedSectorsDesc: string;
    excludedTickers: string;
    excludedTickersDesc: string;
    noTickersExcluded: string;
    howAffects: string;
    stressRanking: string;
    focusSectorsReceive: string;
    portfolioDrift: string;
    allocDriftCompares: string;
    sectorPlan: string;
    cashFloorLabel: string;
    researchBriefLabel: string;
    nearTermPrioritized: string;
    structuralRisks: string;
    balancedView: string;
    riskProtocolLabel: string;
    elevatedThresholds: string;
    reviewAdaptsEvents: string;
    reviewDefaults: string;
    cadence: string;
    savePlan: string;
    planSaved: string;
    sensitivityApplied: string;
    technology: string;
    communicationServices: string;
    consumerDiscretionary: string;
    healthcare: string;
    financials: string;
    energy: string;
    industrials: string;
  };
  // Alerts Panel
  alertsPanel: {
    newAlertRule: string;
    savedRules: string;
    rules: string;
    noRules: string;
    lastTriggered: string;
    triggeredHistory: string;
    simulated: string;
    clear: string;
    noAlerts: string;
    scopeStock: string;
    scopePortfolio: string;
    scopeSector: string;
    scope: string;
    targetLabel: string;
    conditionLabel: string;
    tickerPlaceholder: string;
    sectorPlaceholder: string;
    thresholdLabel: string;
    thresholdPlaceholder: string;
    addRule: string;
  };
  // System Quality Panel
  qualityPanel: {
    title: string;
    subtitle: string;
    alertUsefulness: string;
    alertUsefulnessDesc: string;
    falsePositiveRate: string;
    falsePositiveDesc: string;
    newsDedupQuality: string;
    newsDedupDesc: string;
    timeToInsight: string;
    timeToInsightDesc: string;
    alertQualityBreakdown: string;
    riskLevelAlerts: string;
    newsDrivenAlerts: string;
    trendChangeAlerts: string;
    timeSensitiveSignals: string;
    agentPerformance: string;
    newsAgentPerf: string;
    quantAgentPerf: string;
    riskEnginePerf: string;
    alertEvalPerf: string;
    usefulSuffix: string;
    avgSuffix: string;
    confidenceDistribution: string;
    highConfidence: string;
    mediumConfidence: string;
    lowConfidence: string;
    systemBoundaries: string;
    systemBoundariesDesc: string;
    noTradeExecution: string;
    noTradeExecutionDesc: string;
    noDirectionalAdvice: string;
    noDirectionalAdviceDesc: string;
    humanDecisionRequired: string;
    humanDecisionRequiredDesc: string;
    confidenceTransparency: string;
    confidenceTransparencyDesc: string;
    escalationOverAutomation: string;
    escalationOverAutomationDesc: string;
  };
  // Time ago
  timeAgo: {
    lessThan1h: string;
    hoursAgo: string;
    daysAgo: string;
  };
  // Format deadline
  formatDeadline: {
    passed: string;
    hoursFromNow: string;
    daysHoursFromNow: string;
  };
  // Data-level: protocol labels
  protocolLabel: {
    routineMonitoring: string;
    elevatedMonitoring: string;
    eventDrivenMonitoring: string;
    weekendGapMonitoring: string;
  };
  // Data-level: themes
  themeLabel: {
    consumerElectronics: string;
    aiSemiconductors: string;
    electricVehiclesEnergy: string;
    cloudEnterpriseSoftware: string;
    socialMediaBigTech: string;
  };
  // Score context
  scoreContextExtra: {
    pendingEvent: string;
  };
  // Summary strip extra
  summaryStripExtra: {
    riskSentence: string;
  };
  // Risk protocol extra
  riskProtocolExtra: {
    reviewBeforeEarnings: string;
  };
  // Language toggle
  langToggle: {
    zh: string;
    en: string;
  };
}
