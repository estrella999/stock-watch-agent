/**
 * Chinese translations for dynamically generated / mock content.
 * These are applied at the display layer when locale is "zh".
 *
 * This covers: risk rationale, trend explanation, research summaries,
 * news titles, protocol text, what-changed descriptions, etc.
 */

// ── Risk Profile prose ──────────────────────────────────────

export const riskRationaleZh: Record<string, string> = {
  AAPL: "低波动率（24%），适度回撤（-12.8%），负面新闻极少，未检测到异常波动。",
  NVDA: "较高波动率（45%）和明显回撤（-22.4%），但强劲势头抵消了部分风险。一条负面新闻，非高重要性。",
  TSLA: "1年波动率高（58%），显著回撤（-34.2%），短期波动增幅上升（+12%），4条负面新闻含2条重要的坏消息事件，检测到异常波动。",
  MSFT: "低波动率（21%），浅回撤（-9.3%），波动增幅可忽略，一条轻微负面新闻。稳定的蓝筹风险特征。",
  META: "中等波动率（38%），明显回撤（-18.7%），一条重要的坏消息新闻（欧盟罚款）。无异常价格波动。",
  GOOG: "低波动率（26%），温和回撤（-14.2%），一条重要的坏消息新闻（反垄断）被强劲 AI 搜索动能抵消。无异常波动。",
  AMD: "较高波动率（42%），明显回撤（-28.5%）。一条负面新闻（出口限制风险）为中等重要性。近期强劲产品动能部分抵消。",
  SMCI: "极高波动率（72%），深度回撤（-65.3%），大幅波动增幅（+18%），2条重要的坏消息事件（年报延期、SEC 调查），股价波动超出正常范围。",
  VOO: "极低波动率（14%），浅回撤（-6.2%），零负面新闻。广泛指数分散化提供内在风险缓冲。",
  QQQ: "低波动率（18%），适度回撤（-8.5%），一条关于集中度风险的看跌新闻。科技权重高但分散于100只成分股。",
  COST: "低波动率（16%），浅回撤（-7.8%），零负面新闻。防御性必需消费品特征，会员续约率高。",
  KO: "极低波动率（12%），极小回撤（-5.1%），零负面新闻。经典股息贵族，具备防御性特征。",
  SOXL: "极高波动率（85%），源于3倍杠杆。深度回撤（-52.4%）。大幅波动增幅（+15%）。杠杆衰减风险为结构性。",
  ARM: "较高波动率（48%），明显回撤（-25.8%）。一条中等重要的坏消息新闻（估值争议）。强劲动能抵消风险因素。",
  AMZN: "低波动率（22%），温和回撤（-11.3%），零负面新闻。AWS、零售和广告多元化收入流提供稳定性。",
};

export const trendExplanationZh: Record<string, string> = {
  AAPL: "7天和30天窗口内风险评分维持在25附近。风险因素无重大变化。",
  NVDA: "7天评分稳定在48。30天评分从55改善至48（-7分），波动率收敛。",
  TSLA: "7天内风险评分从65升至78，受波动率上升和负面新闻累积推动。30天趋势同样从58上升。",
  MSFT: "7天评分稳定在18。30天评分从24改善至18（-6分），市场条件趋于稳定。",
  META: "7天风险评分从44升至52，受欧盟监管罚款推动。30天评分在50附近稳定，此前积极因素抵消了部分影响。",
  GOOG: "7天和30天窗口内风险评分均稳定在22。反垄断风险为长期性质，已反映在估值中。",
  AMD: "7天风险评分因中国出口限制标题从40升至45。30天评分在45区间稳定，竞争胜利抵消了地缘政治不利因素。",
  SMCI: "7天风险评分从72飙升至85，SEC 调查加剧了会计合规担忧。30天趋势同样从60上升。治理风险是主导驱动因素。",
  VOO: "所有窗口内风险评分稳定在8。指数级别分散化平滑了个股波动。",
  QQQ: "7天评分持平于15。30天评分从20改善至15，科技财报担忧缓解。",
  COST: "两个窗口内风险评分均稳定在12。持续的防御性表现，无重大风险因素变化。",
  KO: "两个窗口内风险评分均稳定在10。股息贵族地位和防御性行业提供稳定底线。",
  SOXL: "7天评分随半导体行业波动加剧从68升至75。30天评分在72附近稳定，杠杆驱动风险为结构性。",
  ARM: "7天评分稳定在42。30天评分从50改善至42，授权收入增长降低了基本面不确定性。",
  AMZN: "两个窗口内风险评分均稳定在20。平衡的新闻流和稳定的基本面维持低风险姿态。",
};

// ── Research Summaries ──────────────────────────────────────

export const researchZh: Record<string, {
  business_overview: string;
  performance_snapshot: string;
  news_events_summary: string;
  risk_signals_summary: string;
  confidence_rationale: string;
}> = {
  AAPL: {
    business_overview: "苹果公司设计、制造和销售消费电子产品、软件和服务。收入来源包括 iPhone、服务（App Store、iCloud、Apple Music）、Mac、iPad 和可穿戴设备。全球活跃设备超过20亿台。",
    performance_snapshot: "AAPL 今日跌0.42%，5日涨1.15%，1月跌2.37%，1年涨18.92%。当前价格 $227.63。短期因市场轮动走弱，但1年表现依然稳健。",
    news_events_summary: "近期重要事件包括春季发布会宣布 iPhone 新 AI 功能（看涨、高重要性）、服务收入创新高（看涨）、欧盟 App Store 调查（看跌、中等重要性）。整体新闻情绪偏正面。",
    risk_signals_summary: "风险等级为低，评分25。波动率控制在24%，最大回撤温和（-12.8%），无异常波动。7天和30天风险趋势均稳定。",
    confidence_rationale: "所有数据源可用。5条新闻情绪分类清晰。价格和波动率数据完整。无冲突信号。",
  },
  NVDA: {
    business_overview: "英伟达为游戏、数据中心、专业可视化和汽车市场设计 GPU 和片上系统。凭借 CUDA 生态系统和 GPU 架构主导 AI 加速器市场。",
    performance_snapshot: "NVDA 今日涨2.14%，5日涨5.67%，1月涨8.23%，1年涨95.41%，报$878.35。AI 基础设施支出周期驱动强劲势头。",
    news_events_summary: "重大进展包括 Blackwell Ultra GPU 发布和云服务商订单增长40%（均为看涨、高重要性）。中国反垄断审查（看跌、中等）为关注点，但鉴于出口限制，直接影响有限。",
    risk_signals_summary: "风险等级为中，评分48。波动率偏高（45%）和-22.4%的最大回撤被强劲势头抵消。7天趋势稳定，30天趋势改善。",
    confidence_rationale: "历史市场数据完整。财报后文件和更新的业绩指引尚未发布。财报前事件结果覆盖不完整——数据置信度上限为中，待新披露发布后上调。",
  },
  TSLA: {
    business_overview: "特斯拉设计、制造和销售电动汽车、储能系统和太阳能产品。收入以汽车销售为主，能源发电和储能贡献日益增长。",
    performance_snapshot: "TSLA 今日跌3.18%，5日跌6.42%，1月跌12.55%，1年跌8.73%，报$184.22。受交付量不及预期和竞争压力影响，表现显著落后。",
    news_events_summary: "负面新闻主导：Q1 交付量未达预期（看跌、高）、SEC 对马斯克新调查（看跌、高）、中国降价（看跌、中）、欧洲市场份额下滑（看跌、中）。Robotaxi 许可进展是唯一正面推动因素。",
    risk_signals_summary: "风险等级为高，评分78。波动率高（58%），最大回撤严重（-34.2%），短期波动增幅+12%，4条负面新闻含2条重要的坏消息事件。股价波动超出正常范围。7天和30天风险趋势均上升。",
    confidence_rationale: "所有数据源可用。大量新闻（4条负面、1条正面）提供了强信号。风险指标明确无歧义。SEC 调查已确认，非推测。",
  },
  MSFT: {
    business_overview: "微软开发软件、云服务和设备。主要业务包括智能云（Azure）、生产力（Office 365、LinkedIn）和个人计算（Windows、Surface、游戏）。Azure 是主要增长引擎。",
    performance_snapshot: "MSFT 今日涨0.31%，5日涨0.87%，1月涨1.45%，1年涨12.36%，报$415.80。稳定的低波动率增长，符合大盘蓝筹品质特征。",
    news_events_summary: "积极进展包括 Azure AI 收入同比增长55%（看涨、高）、Copilot 扩展（看涨、中）、股东回报增加（看涨、中）。FTC AI 合作审查（看跌、中）是轻微不利因素。",
    risk_signals_summary: "风险等级为低，评分18。波动率在覆盖范围内最低（21%），最大回撤浅（-9.3%），风险趋势稳定至改善。追踪股票中风险最低。",
    confidence_rationale: "所有数据源可用。稳定的蓝筹特征，信号一致。FTC 审查是唯一不确定因素——对实际影响概率低。",
  },
  META: {
    business_overview: "Meta Platforms 运营社交网络服务，包括 Facebook、Instagram、WhatsApp 和 Messenger。收入以广告为主。Reality Labs 致力于元宇宙/AR/VR。",
    performance_snapshot: "META 今日跌1.05%，5日跌2.33%，1月涨3.18%，1年涨42.67%，报$512.47。强劲1年上升趋势中的短期回调。",
    news_events_summary: "信号混合：Reality Labs 亏损收窄（看涨、高）和 Reels 广告收入在美国超越 TikTok（看涨、高）被创纪录的12亿欧元欧盟 GDPR 罚款（看跌、高）抵消。开源 LLM 发布在近期战略上中性。",
    risk_signals_summary: "风险等级为中，评分52。中等波动率（38%）和-18.7%回撤。欧盟罚款推动7天风险趋势上升，但30天趋势保持稳定。一条重要的坏消息事件。",
    confidence_rationale: "欧盟罚款金额已确认（12亿美元），但上诉文件和欧盟成员国监管回应尚未发布。数据覆盖上限为中，待官方后续文件发布后上调。",
  },
  GOOG: {
    business_overview: "Alphabet 运营 Google 搜索、YouTube、Google Cloud 及其他科技业务。搜索广告仍是主要收入来源（约57%），Cloud（约11%）是增长最快的业务。公司正在所有产品线上大力投入 AI。",
    performance_snapshot: "GOOG 今日涨0.85%，5日涨2.1%，1月涨4.5%，1年涨28.3%，报$178.50。稳健升值由 AI 搜索动能和 Cloud 增长加速驱动。",
    news_events_summary: "AI Overviews 推动搜索互动量提升15%（看涨、高）是关键正面信号。DOJ 反垄断救济阶段（看跌、高）是主要风险。Cloud 收入加速至120亿美元年化规模（看涨、中）支撑多元化叙事。",
    risk_signals_summary: "风险等级为低，评分22。波动率26%处于可控范围，回撤温和（-14.2%）。反垄断为长期风险，已反映在估值中。两个窗口内风险趋势均稳定。",
    confidence_rationale: "所有数据源可用。反垄断时间线有据可查。AI 搜索互动数据为第一方可靠数据。Cloud 收入数据来自财报披露。",
  },
  AMD: {
    business_overview: "AMD 设计和销售半导体产品，包括 CPU（Ryzen、EPYC）、GPU（Radeon、Instinct）和自适应计算芯片（Xilinx）。公司在 CPU 领域与英特尔竞争，在 AI 加速器领域与英伟达竞争。数据中心业务是主要增长引擎。",
    performance_snapshot: "AMD 今日涨1.45%，5日涨3.8%，1月跌5.2%，1年涨15.6%，报$162.80。近期波动反映 AI 芯片胜利与地缘政治不利因素之间的混合信号。",
    news_events_summary: "MI350 基准测试比肩英伟达（看涨、高）和20亿美元云合同中标（看涨、高）是强劲正面信号。新的中美出口限制（看跌、中）对中国市场收入构成地缘政治不利因素。",
    risk_signals_summary: "风险等级为中，评分45。波动率较高（42%），明显回撤（-28.5%）。7天趋势因出口限制标题上升。即将到来的财报增加事件风险。",
    confidence_rationale: "基准数据来自独立来源。合同金额已报道但尚未反映在财报中。出口限制范围仍在最终确定——置信度上限为中，待法规文本发布后上调。",
  },
  SMCI: {
    business_overview: "超微电脑设计和制造高性能服务器和存储解决方案，专注于 AI/ML 工作负载。公司为数据中心提供 GPU 优化服务器平台，是 AI 基础设施建设的关键参与者。",
    performance_snapshot: "SMCI 今日跌4.2%，5日跌8.5%，1月跌22.3%，1年跌55.8%，报$42.15。严重跑输，由会计和治理问题主导，掩盖了强劲的底层需求。",
    news_events_summary: "治理危机主导：10-K 提交延迟（看跌、高）和 SEC 正式调查（看跌、高）构成存亡风险。AI 服务器出货量同比增长80%（看涨、中）显示底层需求仍强，但被合规问题掩盖。",
    risk_signals_summary: "风险等级为高，评分85。极高波动率（72%），深度回撤（-65.3%），股价波动超出正常范围。2条重要的坏消息事件。两个窗口内风险趋势均上升。为覆盖范围内最高风险股票。",
    confidence_rationale: "SEC 调查已确认但范围和结果不确定。会计审查结果尚不可用。鉴于审计问题，收入和出货数据可能不可靠。因财务报告不确定性，置信度上限为中。",
  },
  VOO: {
    business_overview: "Vanguard S&P 500 ETF 追踪标普500指数，提供对500家美国大盘公司的分散化投资。费率仅0.03%，是获取美国股票市场广泛投资最具成本效率的方式之一。",
    performance_snapshot: "VOO 今日涨0.15%，5日涨0.8%，1月涨1.2%，1年涨22.5%，报$498.20。稳健升值反映广泛市场强势和超大盘科技股以外的参与度提升。",
    news_events_summary: "市场参与度拓宽（看涨、中）支撑指数持续稳定。AUM 突破5000亿美元里程碑（中性、低）反映被动投资趋势。指数层面无重大负面推动因素。",
    risk_signals_summary: "风险等级为低，评分8。极低波动率（14%），浅回撤（-6.2%），零负面新闻。因广泛指数分散化，为覆盖范围内最低风险资产。",
    confidence_rationale: "指数级别数据高度可靠。500只股票的分散化平滑了个股噪声。无可能实质性改变风险特征的待决事件。",
  },
  QQQ: {
    business_overview: "Invesco QQQ Trust 追踪纳斯达克100指数，提供对纳斯达克最大100家非金融公司的投资。科技权重较大，前几大持仓包括苹果、微软、英伟达、亚马逊和 Meta。",
    performance_snapshot: "QQQ 今日涨0.42%，5日涨1.5%，1月涨2.8%，1年涨30.1%，报$485.60。强劲表现由 AI 和科技动能驱动，跑赢大盘标普500。",
    news_events_summary: "科技财报季临近（中性、中）可能推动近期波动。集中度风险警告（看跌、中）突显对前7大持仓的依赖。整体环境对科技权重持仓仍具建设性。",
    risk_signals_summary: "风险等级为低，评分15。低波动率（18%），适度回撤（-8.5%）。AI 标的集中度是主要结构性担忧。30天趋势随财报担忧缓解而改善。",
    confidence_rationale: "指数成分和权重数据公开可靠。集中度指标为事实数据。财报日历已知。无冲突数据源。",
  },
  COST: {
    business_overview: "好市多经营会员制仓储式连锁店。收入以高销量低利润率的商品销售为主，辅以高利润率的会员费。公司在全球运营870多家仓储门店。",
    performance_snapshot: "COST 今日涨0.22%，5日涨0.5%，1月涨3.1%，1年涨35.2%，报$912.30。持续跑赢反映防御性品质和会员模式的持久性。",
    news_events_summary: "93%的创纪录会员续约率（看涨、高）验证了商业模式的韧性。12家新仓储门店的国际扩张计划（看涨、中）延伸了增长跑道。当前周期无负面推动因素。",
    risk_signals_summary: "风险等级为低，评分12。低波动率（16%），浅回撤（-7.8%），零负面新闻。防御性必需消费品特征在不确定市场中提供稳定性。",
    confidence_rationale: "会员续约数据来自公司文件。扩张计划已确认并获得资金支持。一致的运营指标提供高数据可靠性。",
  },
  KO: {
    business_overview: "可口可乐在全球制造和分销饮料，包括碳酸软饮料、水、果汁和能量饮料。公司通过全球装瓶合作伙伴网络运营，约70%的收入来自国际市场。",
    performance_snapshot: "KO 今日跌0.18%，5日跌0.3%，1月涨1.5%，1年涨8.2%，报$62.45。低贝塔表现符合股息贵族特征和防御性定位。",
    news_events_summary: "连续第64年增加年度股息（看涨、中）强化了收入型投资者的吸引力。新兴市场强劲的销量增长（看涨、中）支撑长期收入多元化。无负面推动因素。",
    risk_signals_summary: "风险等级为低，评分10。极低波动率（12%），极小回撤（-5.1%），零负面新闻。为覆盖范围内仅次于 VOO 的第二低风险资产。",
    confidence_rationale: "股息历史为事实数据。新兴市场销量数据来自季度财报。稳定、可预测的商业模式为所有数据点提供高置信度。",
  },
  SOXL: {
    business_overview: "Direxion 半导体多头3倍 ETF 寻求 ICE 半导体指数每日投资回报的300%。提供对半导体行业的放大投资，但在较长持有期内存在显著杠杆衰减风险。",
    performance_snapshot: "SOXL 今日涨3.5%，5日涨8.2%，1月跌12.5%，1年涨22.8%，报$28.90。极端短期波动反映3倍杠杆对半导体行业波动的放大效应。",
    news_events_summary: "半导体周期扩张（看涨、中）利好杠杆持仓。杠杆风险警告（看跌、中）突显3倍每日再平衡固有的结构性衰减和波动拖累。",
    risk_signals_summary: "风险等级为高，评分75。极高波动率（85%），深度回撤（-52.4%）。风险是结构性的，源于3倍杠杆而非事件驱动。仅适合短期战术性仓位。",
    confidence_rationale: "ETF 机制已充分理解。半导体周期定位为市场共识。因杠杆 ETF 行为在多日持有期内由复利效应导致的不可预测性，置信度上限为中。",
  },
  ARM: {
    business_overview: "Arm Holdings 设计和授权处理器架构，广泛应用于几乎所有智能手机以及不断扩展的物联网、汽车和数据中心芯片。收入来自前期授权费和按芯片计收的版税，形成资本轻量化、高利润率的商业模式。",
    performance_snapshot: "ARM 今日涨2.1%，5日涨5.3%，1月涨8.7%，1年涨85.4%，报$145.20。卓越的1年表现由 AI 边缘计算叙事和 v9 架构版税提升驱动。",
    news_events_summary: "AI 边缘计算合作伙伴关系（看涨、高）和授权收入激增35%（看涨、高）验证了增长逻辑。80倍远期市盈率的估值争议（看跌、中）造成标题风险但反映增长溢价。",
    risk_signals_summary: "风险等级为中，评分42。波动率较高（48%），回撤-25.8%反映成长股特征。30天趋势随授权收入增长降低不确定性而改善。估值是主要风险因素。",
    confidence_rationale: "授权收入数据来自财报。合作公告已确认。因即将到来的财报事件和高估值对指引修订的敏感性，置信度上限为中。",
  },
  AMZN: {
    business_overview: "亚马逊经营电商、云计算（AWS）、数字广告和娱乐业务。AWS 是利润引擎（约占运营利润的65%），零售提供规模和客户获取。广告是按利润率贡献增长最快的业务。",
    performance_snapshot: "AMZN 今日涨0.65%，5日涨1.8%，1月涨5.2%，1年涨32.5%，报$192.30。稳健的全面强势由 AWS 重新加速和零售利润率扩张驱动。",
    news_events_summary: "AWS 在 AI 工作负载驱动下增速重新加速至22%（看涨、高）是关键推动因素。零售利润率连续第三个季度改善（看涨、中）验证了成本纪律。150亿美元物流投资（中性、中）强化护城河但压制近期自由现金流。",
    risk_signals_summary: "风险等级为低，评分20。低波动率（22%），温和回撤（-11.3%），零负面新闻。多元化商业模式提供跨业务的自然对冲。",
    confidence_rationale: "AWS 收入数据来自财报。零售利润率趋势为多季度确认。物流投资已宣布并获得资金支持。所有数据源可靠且一致。",
  },
};

// ── News titles ─────────────────────────────────────────────

export const newsTitleZh: Record<string, string> = {
  "Apple announces new AI features for iPhone at spring event": "苹果在春季发布会上宣布 iPhone 新 AI 功能",
  "App Store revenue hits record $24B in 2025": "App Store 2025年收入创新高达240亿美元",
  "EU opens new inquiry into Apple's App Store practices": "欧盟对苹果 App Store 行为展开新调查",
  "Apple Services revenue surpasses Wall Street estimates": "苹果服务收入超华尔街预期",
  "iPhone 16 demand reportedly strong in Asia markets": "据报道 iPhone 16 在亚洲市场需求强劲",
  "NVIDIA unveils Blackwell Ultra GPU architecture": "英伟达发布 Blackwell Ultra GPU 架构",
  "Cloud providers increase NVIDIA orders by 40%": "云服务商英伟达订单增长40%",
  "China opens antitrust review of NVIDIA market dominance": "中国对英伟达市场主导地位展开反垄断审查",
  "NVIDIA announces $10B stock buyback program": "英伟达宣布100亿美元股票回购计划",
  "AI chip demand forecast raised by 25% for 2026": "2026年 AI 芯片需求预测上调25%",
  "Tesla Q1 deliveries miss analyst expectations by 12%": "特斯拉 Q1 交付量低于分析师预期12%",
  "SEC opens new inquiry into Elon Musk's Tesla communications": "SEC 对马斯克特斯拉通讯展开新调查",
  "Tesla cuts prices in China for third time this year": "特斯拉年内第三次在中国降价",
  "European EV market share shifts away from Tesla": "欧洲电动车市场份额从特斯拉转移",
  "Tesla receives robotaxi operating permit in California": "特斯拉获得加州 Robotaxi 运营许可",
  "Azure AI revenue grows 55% year-over-year": "Azure AI 收入同比增长55%",
  "Microsoft expands Copilot to all Office 365 tiers": "微软将 Copilot 扩展至所有 Office 365 层级",
  "FTC reviews Microsoft's AI partnership agreements": "FTC 审查微软 AI 合作协议",
  "Microsoft increases shareholder returns by 15%": "微软股东回报增长15%",
  "Azure wins major government cloud contract": "Azure 赢得重大政府云合同",
  "Meta's Reality Labs losses narrow for second straight quarter": "Meta Reality Labs 连续第二季度亏损收窄",
  "EU fines Meta record $1.2B for GDPR violations": "欧盟因 GDPR 违规对 Meta 处以创纪录12亿美元罚款",
  "Reels ad revenue surpasses TikTok in US market": "Reels 广告收入在美国市场超越 TikTok",
  "Meta releases open-source LLM challenging GPT-4": "Meta 发布挑战 GPT-4 的开源大语言模型",
  "Instagram reaches 2.5 billion monthly active users": "Instagram 月活用户达25亿",
  // Additional mock.ts news titles (different from the API-style titles)
  "Apple Services revenue hits new quarterly record": "苹果服务收入创季度新高",
  "EU regulators open new inquiry into App Store policies": "欧盟监管机构对 App Store 政策展开新调查",
  "Analyst upgrades Apple to overweight citing AI catalyst": "分析师以 AI 推动因素为由将苹果评级上调至增持",
  "Apple supplier reports steady component orders for Q2": "苹果供应商报告 Q2 元件订单稳定",
  "NVIDIA unveils next-gen Blackwell Ultra GPU for AI data centers": "英伟达发布新一代 Blackwell Ultra GPU 用于 AI 数据中心",
  "Major cloud providers increase NVIDIA chip orders by 40%": "主要云服务商英伟达芯片订单增长40%",
  "NVIDIA faces antitrust scrutiny in China over AI chip market": "英伟达在中国 AI 芯片市场面临反垄断审查",
  "AI chip demand expected to sustain through 2027, analysts say": "分析师称 AI 芯片需求预计将持续至2027年",
  "NVIDIA partner ecosystem expands with 15 new software integrations": "英伟达合作伙伴生态新增15项软件集成",
  "Tesla Q1 deliveries miss estimates as competition intensifies": "特斯拉 Q1 交付量不及预期，竞争加剧",
  "Elon Musk faces new SEC inquiry over social media disclosures": "马斯克因社交媒体披露问题面临 SEC 新调查",
  "Tesla price cuts in China deepen margin concerns": "特斯拉在中国继续降价加深利润率担忧",
  "Tesla Robotaxi permit approved in two additional states": "特斯拉 Robotaxi 在另外两个州获得许可",
  "Global EV market share data shows Tesla slipping to third in Europe": "全球电动车市场份额数据显示特斯拉在欧洲降至第三",
  "FTC reviews Microsoft's AI partnerships for competition concerns": "FTC 因竞争问题审查微软 AI 合作关系",
  "Microsoft raises dividend by 10%, announces $30B buyback": "微软股息增长10%，宣布300亿美元回购",
  "Microsoft Teams surpasses 400M monthly active users": "Microsoft Teams 月活用户突破4亿",
  "Meta's Reality Labs losses narrow as Quest Pro 2 gains traction": "Meta Reality Labs 亏损收窄，Quest Pro 2 获得市场关注",
  "Instagram Reels ad revenue surpasses TikTok in US market": "Instagram Reels 广告收入在美国市场超越 TikTok",
  "EU fines Meta $1.2B over data transfer violations": "欧盟因数据传输违规对 Meta 罚款12亿美元",
  "Meta open-sources new LLM model, intensifying AI competition": "Meta 开源新大语言模型，加剧 AI 竞争",
  "Threads app reaches 200M daily active users": "Threads 应用日活用户达2亿",

  // GOOG
  "Google AI Overviews drive 15% increase in Search engagement": "Google AI Overviews 推动搜索互动量提升15%",
  "DOJ antitrust trial enters remedy phase for Google Search monopoly": "DOJ 反垄断审判进入 Google 搜索垄断救济阶段",
  "Google Cloud Platform revenue accelerates to $12B quarterly run rate": "Google Cloud Platform 收入加速至120亿美元季度年化规模",

  // AMD
  "AMD MI350 AI accelerator benchmarks rival NVIDIA in inference workloads": "AMD MI350 AI 加速器基准测试在推理工作负载上比肩英伟达",
  "AMD wins $2B data center contract with major cloud provider": "AMD 赢得主要云服务商20亿美元数据中��合同",
  "New US export restrictions may limit AMD chip sales to China": "新的美国出口限制可能制约 AMD 对华芯片销售",

  // SMCI
  "Super Micro delays 10-K filing amid ongoing accounting review": "超微电脑在持续会计审查中推迟 10-K 提交",
  "SEC opens formal inquiry into Super Micro financial reporting practices": "SEC 对超微电脑财务报告行为展开正式调查",
  "Despite controversy, Super Micro AI server shipments grow 80% YoY": "尽管存在争议，超微电脑 AI 服务器出货量同比增长80%",

  // VOO
  "S&P 500 continues steady climb amid broadening market participation": "标普500在市场参与度拓宽中持续稳步上涨",
  "Vanguard S&P 500 ETF surpasses $500B in assets under management": "Vanguard 标普500 ETF 管理资产突破5000亿美元",

  // QQQ
  "Tech earnings season expected to drive Nasdaq-100 volatility": "科技财报季预计将推动纳斯达克100波动",
  "Analysts warn Nasdaq-100 AI concentration risk at historic highs": "分析师警告纳斯达克100 AI 集中度风险处于历史高位",

  // COST
  "Costco membership renewals hit record 93% rate in latest quarter": "好市多最新季度会员续约率创93%纪录",
  "Costco accelerates international expansion with 12 new warehouse openings planned": "好市多加速国际扩张，计划新开12家仓储���店",

  // KO
  "Coca-Cola raises annual dividend for 64th consecutive year": "可口可乐连续第64年提高年度股息",
  "Coca-Cola reports strong volume growth in emerging markets": "可口可乐报告新兴市场销量强劲增长",

  // SOXL
  "Semiconductor cycle entering expansion phase, benefiting leveraged ETFs": "半导体周期进入扩张阶段，利好杠杆 ETF",
  "Leveraged ETF risks highlighted as semiconductor volatility persists": "半导体波动持续，杠杆 ETF 风险凸显",

  // ARM
  "Arm expands AI edge computing partnerships with major device makers": "Arm 扩大与主要设备厂商的 AI 边缘计算合作",
  "Arm licensing revenue surges 35% as v9 architecture adoption accelerates": "Arm 授权收入激增35%，v9 架构采纳加速",
  "Analysts debate whether Arm's premium valuation is justified": "分析师就 Arm 高溢价估值是否合理展开辩论",

  // AMZN
  "AWS revenue growth reaccelerates to 22% YoY on AI workload demand": "AWS 收入增速在 AI 工作负载需求推动下重新加速至同比22%",
  "Amazon retail margins improve for third consecutive quarter": "亚马逊零售利润率连续第三个季度改善",
  "Amazon invests $15B in same-day delivery logistics network expansion": "亚马逊���资150亿美元扩展当日达物流网络",
};

// ── Watchlist news titles ───────────────────────────────────

export const watchlistNewsZh: Record<string, string> = {
  "Apple announces new AI features for iPhone at spring event": "苹果发布 iPhone 新 AI 功能",
  "NVIDIA unveils Blackwell Ultra GPU architecture": "英伟达发布 Blackwell Ultra GPU",
  "Tesla Q1 deliveries miss analyst expectations by 12%": "特斯拉 Q1 交付不及预期",
  "Azure AI revenue grows 55% year-over-year": "Azure AI 收入同比增55%",
  "EU fines Meta record $1.2B for GDPR violations": "欧盟对 Meta 罚款12亿美元",
  "Google AI Overviews drive 15% increase in Search engagement": "Google AI 推动搜索互动提升15%",
  "AMD MI350 AI accelerator benchmarks rival NVIDIA in inference workloads": "AMD MI350 基准测试比肩英伟达",
  "SEC opens formal inquiry into Super Micro financial reporting practices": "SEC 对超微电脑展开正式调查",
  "S&P 500 continues steady climb amid broadening market participation": "标普500在参与度拓宽中稳步上涨",
  "Tech earnings season expected to drive Nasdaq-100 volatility": "科技财报季预计推动纳指100波动",
  "Costco membership renewals hit record 93% rate in latest quarter": "好市多会员续约率创93%纪录",
  "Coca-Cola raises annual dividend for 64th consecutive year": "可口可乐连续第64年提高股息",
  "Leveraged ETF risks highlighted as semiconductor volatility persists": "杠杆 ETF 风险凸显",
  "Arm expands AI edge computing partnerships with major device makers": "Arm 扩大 AI 边缘计算合作",
  "AWS revenue growth reaccelerates to 22% YoY on AI workload demand": "AWS 增速重新加速至22%",
};

// ── Research Brief (thesis / risks / catalysts) ─────────────

export const researchBriefZh: Record<string, {
  thesis: string;
  what_changed_summary: string;
  check_summary?: string;
  risks: Array<{ statement: string; evidence: string[] }>;
  catalysts: Array<{ statement: string; evidence: string[] }>;
}> = {
  AAPL: {
    thesis:
      "苹果正处于稳定监控阶段，近期正面推动因素（春季产品发布会）被适度的欧盟监管不利因素所抵消。风险特征为低且趋势稳定，得到服务业务强劲增长的支撑。",
    what_changed_summary:
      "风险评分在7天内从20升至22——变化极小。主要驱动因素是欧盟监管噪声略有上升（App Store 合规审查）。服务收入创新高，部分抵消了监管方面的担忧。",
    risks: [
      {
        statement: "欧盟监管审查带来持续的合规成本风险",
        evidence: [
          "欧盟 App Store 合规审查于3月14日启动",
          "此前欧盟罚款合计18亿美元，未对利润率造成实质影响",
          "新《数字市场法》执法周期将于2026年 Q2 开始",
        ],
      },
      {
        statement: "中国市场疲软可能对硬件收入构成压力",
        evidence: [
          "2026年 Q1 iPhone 在中国出货量同比下降3%",
          "本地竞争对手（华为、小米）在高端市场夺取份额",
        ],
      },
    ],
    catalysts: [
      {
        statement: "春季发布会可能引发 AI 驱动的换机超级周期",
        evidence: [
          "春季产品发布会定于下周举行",
          "Apple Intelligence 功能将扩展至3个新设备品类",
          "分析师共识：如 AI 功能引发共鸣，iPhone 销量可增长8-12%",
        ],
      },
      {
        statement: "服务业务利润率扩张持续加速",
        evidence: [
          "最新季度服务收入创历史新高",
          "服务毛利率超过70%——公司历史最高水平",
          "经常性收入基础已超过10亿付费订阅",
        ],
      },
    ],
  },

  NVDA: {
    thesis:
      "英伟达的核心需求逻辑依然成立——AI 基础设施支出正在加速，Blackwell 量产进度超前。矛盾点在于强劲的基本面动能与财报带来的集中二元风险之间的博弈：历史财报后波动幅度达 ±8-15%，可能在任一方向上大幅重新定价。",
    what_changed_summary:
      "风险评分稳定在48。5日涨幅 +5.67% 显示财报前资金布局。波动增幅 +0.06 表明市场正在定价更高的近期不确定性。",
    check_summary: "在财报前审查仓位规模——事件结果可能实质性地改变评分。",
    risks: [
      {
        statement: "鉴于历史波动率，财报后跳空风险升高",
        evidence: [
          "财报将于2个交易日后发布（2026-03-19 周四）",
          "近6个季度财报后历史波动幅度：±8-15%",
          "期权市场定价隐含波动幅度 ±10.2%",
          "短期波动增幅高于基线 +0.06",
        ],
      },
      {
        statement: "AI 资本支出周期放缓可能压缩估值",
        evidence: [
          "3家超大规模云厂商 CFO 在 Q4 电话会议中提到资本支出效率审查",
          "NVDA 以35倍远期市盈率交易——定价反映持续增长预期",
        ],
      },
    ],
    catalysts: [
      {
        statement: "数据中心收入指引可能超出市场共识",
        evidence: [
          "Blackwell 架构量产进度超前",
          "本月2家主要云服务商宣布扩大与英伟达的合作",
          "市场共识数据中心预估可能低于内部轨迹5-8%",
        ],
      },
    ],
  },

  TSLA: {
    thesis:
      "特斯拉正处于风险升高阶段，公司管理层出了状况，同时竞争对手在抢市场。风险评分在7天内从65跃升至78，出现2个顶级看跌事件和异常价格波动，需要关注。",
    what_changed_summary:
      "风险评分在7天内从65飙升至78——当前投资组合中最大的变动。Q1 交付不及预期和 SEC 调查叠加单日 -3.18% 和5日 -6.42% 的下跌，将风险特征推入高位区域。",
    check_summary: "看看管理层问题和交付压力是在好转还是继续恶化。",
    risks: [
      {
        statement: "来自多方面的监管和治理压力",
        evidence: [
          "SEC 对马斯克社交媒体披露展开调查（3月14日）",
          "Q1 交付量未达预期——需求疲软信号（3月15日）",
          "风险评分7天内上升13分（65→78）",
          "4条负面新闻，其中2条重要的坏消息",
        ],
      },
      {
        statement: "价格动能崩溃预示潜在趋势反转",
        evidence: [
          "1日回报 -3.18%，5日 -6.42%，1月 -12.55%",
          "股价波动超出正常范围",
          "短期波动增幅 +12%——投资组合中最高",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Robotaxi 监管进展可能改变市场叙事",
        evidence: [
          "NHTSA 自动驾驶车辆框架审查待决",
          "FSD V13 在有限测试中显示出改善的安全指标",
        ],
      },
    ],
  },

  MSFT: {
    thesis:
      "微软处于低风险稳定阶段，在云、企业软件和 AI 领域实现广泛多元化。近期无重大负面变化——30天风险趋势正在改善，主要增长驱动力完好。在待决的 FTC 周末观察点之外，正常关注即可。",
    what_changed_summary:
      "风险评分在7天内保持18不变。轻微正面变动：Azure 收入增长连续第二个季度加速。未检测到负面信号。所有监控指标处于正常范围。",
    risks: [
      {
        statement: "云捆绑反垄断审查可能带来监管拖累",
        evidence: [
          "FTC 云市场研究自2025年 Q4 持续进行中",
          "欧盟《数字市场法》合规审计计划于2026年 Q2 进行",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Copilot 企业采纳正达到拐点",
        evidence: [
          "最新财报中 Copilot 收入环比增长40%",
          "财富500强采纳率超过60%",
          "初始部署后6个月内平均座位扩展3.2倍",
        ],
      },
      {
        statement: "Azure AI 服务驱动云收入加速增长",
        evidence: [
          "Azure 增速重新加速至同比33%（上季度为29%）",
          "AI 服务现占 Azure 收入的12%，一年前为6%",
        ],
      },
    ],
  },

  META: {
    thesis:
      "Meta 正经历一个中等风险时期，主要受欧盟大额监管罚款和持续的隐私审查驱动。底层业务依然强劲，广告收入持续增长，但监管阴影带来近期不确定性。",
    what_changed_summary:
      "风险评分在7天内从44升至52，主要受欧盟隐私罚款（12亿美元）及后续监管评论推动。风险趋势从稳定转为上升。广告业务基本面保持稳健，同比增长22%。",
    check_summary: "关注欧盟后续行动，以及积极的产品信号能否抵消监管阴影。",
    risks: [
      {
        statement: "欧盟隐私执法带来持续的监管和财务风险",
        evidence: [
          "欧盟隐私罚款12亿美元于3月13日宣布",
          "上诉程序可能持续12-18个月",
          "欧盟成员国可能采取额外行动",
          "风险评分7天内上升8分",
        ],
      },
      {
        statement: "Reality Labs 亏损可能面临投资者更严格的审视",
        evidence: [
          "最新季度 Reality Labs 运营亏损46亿美元",
          "本月2位分析师因元宇宙支出担忧下调评级",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 驱动的广告定向优化正在扩大利润率",
        evidence: [
          "每用户广告收入同比增长18%",
          "Advantage+ AI 广告系列现占总广告支出的35%",
          "广告主留存率达5年新高",
        ],
      },
    ],
  },

  GOOG: {
    thesis:
      "Alphabet 仍然是以搜索垄断经济和 Cloud/AI 收入加速为锚点的低风险核心持仓。主要不利因素是 DOJ 反垄断救济阶段，可能迫使默认搜索分发的结构性变化——但时间线延伸至2027年以后，财务影响仍属推测。",
    what_changed_summary:
      "风险评分在7天内保持25稳定。Google Cloud 收入增速重新加速至同比30%，抵消了 DOJ 救济听证会持续带来的轻微负面情绪。未检测到异常价格行为。",
    risks: [
      {
        statement: "DOJ 反垄断救济措施可能扰乱默认搜索分发收入",
        evidence: [
          "DOJ 救济阶段听证会自2026年 Q1 持续进行中",
          "可能失去价值约200亿美元/年的苹果默认搜索协议",
          "救济实施时间线最早延伸至2027年",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Google Cloud 和 Gemini AI 采纳推动收入多元化",
        evidence: [
          "Google Cloud 最新季度收入同比增长30%",
          "Gemini API 企业客户调用量环比增长5倍",
          "Cloud 运营利润率连续第三个季度为正",
        ],
      },
      {
        statement: "YouTube 广告和订阅打造持久增长引擎",
        evidence: [
          "YouTube 广告收入同比增长16%",
          "YouTube Premium/Music 全球订阅用户突破1.2亿",
        ],
      },
    ],
  },

  AMD: {
    thesis:
      "AMD 处于中等风险阶段，在强劲的 AI GPU 动能和来自英伟达的激烈竞争压力之间寻求平衡。MI300X 产能提升在推进但市场份额增长慢于多头预期。即将到来的财报将是验证 AI 收入轨迹的关键推动因素。",
    what_changed_summary:
      "风险评分在7天内从38升至42。信号混合：MI300X 出货量增长但未达到偏高的买方预期。英伟达 Blackwell 产能提升加剧竞争压力。财报将于10个交易日后发布。",
    check_summary: "在财报前审查仓位规模——竞争格局仍在变化。",
    risks: [
      {
        statement: "英伟达 Blackwell 产能提升可能限制 AMD 的 AI GPU 市场份额增长",
        evidence: [
          "英伟达 Blackwell 量产进度超前且基准测试结果更优",
          "AMD MI300X 占 AI 加速器市场份额约12%，低于15%目标",
          "两次超大规模云厂商采购评审倾向于英伟达的下一周期产品",
        ],
      },
      {
        statement: "盈利预期偏高——不及预期风险高于平均",
        evidence: [
          "财报将于约10个交易日后发布",
          "过去60天市场共识 AI 收入预估上调20%",
          "期权隐含财报后波动幅度 ±9%",
        ],
      },
    ],
    catalysts: [
      {
        statement: "MI350X 下一代发布可能重塑竞争格局",
        evidence: [
          "MI350X 于2026年 Q2 向重点客户送样",
          "早期基准泄露显示较 MI300X 性能提升40%",
          "3个二线云服务商设计中标待定",
        ],
      },
    ],
  },

  SMCI: {
    thesis:
      "超微电脑处于以未解决的治理和会计问题为主导的高风险阶段。虽然 AI 服务器需求提供强劲收入有利因素，但年报没按时提交和换了审计公司带来很大的不确定性，有退市或重新审计的风险。",
    what_changed_summary:
      "风险评分处于82的高位且持续上升。公司错过了延期的年报提交截止日期，并宣布12个月内第二次换审计公司。空头头寸飙升至流通股的18%。尽管如此，受 AI 服务器需求推动，收入增速仍超100%。",
    check_summary: "治理问题的解决是二元性的——密切关注提交状态和纳斯达克合规时间表。",
    risks: [
      {
        statement: "会计和治理危机构成存亡级监管风险",
        evidence: [
          "10-K 提交已超过延期截止日期",
          "12个月内第二次换审计公司（安永 → BDO）",
          "多家媒体报道 DOJ 初步调查",
          "纳斯达克合规通知已发出——退市时间表已激活",
        ],
      },
      {
        statement: "空头压力和机构撤离压缩估值",
        evidence: [
          "空头头寸占流通股18%，三个月前为8%",
          "3家主要机构持有人在最新13F文件中减仓超50%",
          "尽管收入增长，股价较52周高点下跌40%",
        ],
      },
    ],
    catalysts: [
      {
        statement: "若治理问题解决，AI 服务器需求可稳定收入",
        evidence: [
          "最新报告季度收入同比增长110%",
          "据报道超大规模客户积压订单超150亿美元",
        ],
      },
    ],
  },

  VOO: {
    thesis:
      "VOO（标普500指数 ETF）是提供广泛美国大盘股投资的低风险核心持仓。主要结构性担忧是前10大持仓的市场集中度上升，但这是市值加权指数的已知特征而非新兴风险。",
    what_changed_summary:
      "风险评分稳定在15。标普500在过去30天上涨2.1%，实现波动率较低。前10大持仓占指数权重35%——偏高但处于当前市场周期的历史区间内。",
    risks: [
      {
        statement: "超大盘科技股的市场集中度造成相关性回撤风险",
        evidence: [
          "前10大持仓占指数权重35%",
          "Magnificent 7 股票约占标普500市值的30%",
          "科技股协调性抛售可能导致指数超常下跌",
        ],
      },
    ],
    catalysts: [
      {
        statement: "广泛的盈利增长支撑指数级别升值",
        evidence: [
          "标普500最新季度盈利同比增长12%",
          "广度改善——65%的成分股高于200日移动均线",
          "远期市盈率21倍——略高于10年均值但有增长支撑",
        ],
      },
    ],
  },

  QQQ: {
    thesis:
      "QQQ（纳斯达克100指数 ETF）是增长空间高于 VOO 但科技集中度更高的低至中风险持仓。表现与 AI/云支出周期和超大盘科技股盈利动能紧密挂钩。",
    what_changed_summary:
      "风险评分22，保持稳定。纳斯达克100过去30天跑赢标普500达3%，由 AI 相关持仓驱动。集中度风险高于 VOO，前10大持仓占指数权重52%。",
    risks: [
      {
        statement: "重度科技集中度放大行业特定回撤风险",
        evidence: [
          "前10大持仓占纳斯达克100权重52%",
          "科技行业权重超过指数的60%",
          "前几大持仓间平均成对相关性偏高，达0.72",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 基础设施支出周期利好多数前几大持仓",
        evidence: [
          "前10大持仓中有7只直接受益于 AI 资本支出周期",
          "纳斯达克100盈利同比增长18%——跑赢标普500",
          "加速的收入增长支撑估值扩张",
        ],
      },
    ],
  },

  COST: {
    thesis:
      "好市多是低风险防御性持仓，拥有卓越的会员续约率和持续的同店销售增长。股价以溢价估值交易反映其品质，但商业模式在整个周期中提供可靠表现。",
    what_changed_summary:
      "风险评分12，保持不变。会员续约率93.4%——接近历史最高。同店销售增长6.8%，超出市场共识80个基点。监控期内未检测到负面信号。",
    risks: [
      {
        statement: "溢价估值限制上行空间并对增长减速敏感",
        evidence: [
          "以约52倍远期市盈率交易——即便对好市多而言也处于历史高位",
          "市场共识预期 EPS 增长8-10%，但当前水平下估值扩张空间有限",
        ],
      },
    ],
    catalysts: [
      {
        statement: "会员费提价和电商增长正在扩大利润率",
        evidence: [
          "会员费提价于2026年 Q1 生效——7年来首次",
          "电商销售同比增长18%，单位经济持续改善",
          "本财年国际扩张新增25家仓储门店",
        ],
      },
    ],
  },

  KO: {
    thesis:
      "可口可乐是提供稳定性和股息收入的低风险防御性持仓。业务受益于全球定价权和品牌持久力。汇率不利因素是主要近期担忧，但在当前估值水平已基本被消化。",
    what_changed_summary:
      "风险评分14，保持稳定。有机收入增长11%超预期，由新兴市场定价权驱动。外汇不利因素将报告增长降至3%，但符合公司指引。",
    risks: [
      {
        statement: "强美元环境造成持续的外汇折算不利因素",
        evidence: [
          "美元走强使报告收入增长减少约8个百分点",
          "60%的收入来自美国以外",
          "外汇对冲计划仅覆盖未来12个月约50%的风险",
        ],
      },
    ],
    catalysts: [
      {
        statement: "定价权和新兴市场销量增长维持有机增长动能",
        evidence: [
          "有机收入增长11%——连续第5个季度超过10%",
          "价格/结构贡献9%，销量贡献2%",
          "印度和东南亚销量实现两位数增长",
        ],
      },
    ],
  },

  SOXL: {
    thesis:
      "SOXL（3倍杠杆半导体 ETF）是高风险战术性仓位，受每日复利衰减和极端波动影响。仅适合对半导体周期的短期方向性押注。当前 AI 资本支出超级周期提供有利因素，但杠杆衰减使长期持有对资本具有破坏性。",
    what_changed_summary:
      "风险评分85，处于高位。30天回报+18%反映半导体反弹的杠杆上行，但4.2%的日波动率意味着复利衰减正在主动侵蚀长期价值。相对3倍日 SOX 指数的跟踪误差处于正常范围。",
    check_summary: "评估持有期并考虑减仓——杠杆衰减在波动加剧的环境中加速。",
    risks: [
      {
        statement: "杠杆每日重置在波动或横盘市场中造成结构性衰减",
        evidence: [
          "3倍每日杠杆意味着 SOX 单日跌11%时回撤-33%",
          "横盘市场中历史年化衰减8-15%",
          "持有期超过1-2周显著增加跟踪误差",
        ],
      },
      {
        statement: "半导体周期见顶风险可能触发剧烈的杠杆回撤",
        evidence: [
          "SOX 指数接近历史高点——周期见顶指标信号不一",
          "存储定价在18个月上行周期后显示早期平台化迹象",
          "SOX 回调20%将转化为 SOXL 约50-60%的回撤",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 资本支出周期延续可推动半导体进一步上涨",
        evidence: [
          "超大规模云厂商资本支出同比增长35%且无减速信号",
          "台积电晶圆厂利用率超95%——需求超过供给",
        ],
      },
    ],
  },

  ARM: {
    thesis:
      "Arm Holdings 处于中等风险增长阶段，受 AI 边缘计算的 IP 授权强劲有利因素驱动，但以溢价估值交易，容错空间有限。从版税到更高价值计算子系统授权的转型在推进但执行风险仍存。",
    what_changed_summary:
      "风险评分45，7天内保持稳定。正面数据点：Armv9 采纳率达到新芯片设计的25%，加速单位版税增长。偏高的估值（80倍远期市盈率）使其对任何指引不及预期敏感。",
    risks: [
      {
        statement: "溢价估值在任何执行失误时造成放大的下行风险",
        evidence: [
          "以约80倍远期市盈率交易——半导体同行中最高",
          "收入必须年增长超25%才能支撑当前估值",
          "可比 IP 授权公司以30-40倍远期市盈率交易",
        ],
      },
      {
        statement: "中国授权限制可能制约可触达市场",
        evidence: [
          "Arm 中国（独立实体）贡献约20%的版税收入",
          "中美科技限制可能进一步制约高端 IP 授权",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Armv9 采纳推动移动和数据中心的单位版税提升",
        evidence: [
          "Armv9 采纳率达到新芯片设计的25%，上季度为15%",
          "Armv9 单位版税率为 Armv8 的2倍",
          "数据中心 CPU 市场份额通过 Neoverse 平台增长",
        ],
      },
    ],
  },

  AMZN: {
    thesis:
      "亚马逊是低风险持仓，拥有 AWS 云和零售效率改善的双增长引擎。AWS 重新加速和运营利润率扩张正在推动有利的风险回报。当前监控期内无重大负面信号。",
    what_changed_summary:
      "风险评分20，保持稳定。AWS 收入增速重新加速至同比19%（从13%低谷）。北美零售运营利润率达到6.2%——公司历史最高。自由现金流生成显著改善。",
    risks: [
      {
        statement: "FTC 反垄断案造成长尾监管不确定性",
        evidence: [
          "FTC 诉亚马逊反垄断案定于2026年 Q4 审理",
          "潜在救济措施包括市场平台结构性分离",
          "审理期间法律费用估计超5亿美元",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AWS 重新加速和 AI 服务推动云增长拐点",
        evidence: [
          "AWS 收入同比增长19%，较3个季度前13%低谷回升",
          "AWS AI 服务（Bedrock、SageMaker）保持三位数增长",
          "AWS 积压订单突破1600亿美元——历史最高",
        ],
      },
      {
        statement: "零售利润率扩张创造显著运营杠杆",
        evidence: [
          "北美零售运营利润率6.2%——两年前为1.5%",
          "区域化履约网络将单位服务成本降低15%",
          "当日/次日达现覆盖90%的美国 Prime 会员",
        ],
      },
    ],
  },
};

// ── Protocol text ───────────────────────────────────────────

export const protocolTextZh: Record<string, {
  trigger_condition: string;
  suggested_action: string;
}> = {
  elevated: {
    trigger_condition:
      "风险评分 ≥ 70 或 7天和30天风险趋势均上升 或 股价波动超出正常范围",
    suggested_action:
      "建议提高审查频率。评估潜在风险是否与投资组合和风险承受能力一致。",
  },
  event_driven: {
    trigger_condition:
      "7天内有可能改变风险特征的待决事件",
    suggested_action:
      "审查相对于事件的潜在风险。当前风险趋势——事件结果可能实质性地改变评分。",
  },
  weekend_gap: {
    trigger_condition:
      "周四/周五收盘时存在可能导致周一跳空的非财报待决事件",
    suggested_action:
      "注意待决事件状态。鉴于当前风险水平，无需立即行动，但需关注周一可能的跳空。",
  },
  normal: {
    trigger_condition:
      "无升高风险信号，无待决高影响事件",
    suggested_action:
      "继续标准监控节奏。当前无需审查操作。",
  },
};

// ── Signal text ─────────────────────────────────────────────

export const signalTextZh = {
  earningsLabel: (date: string) => `财报 ${date}`,
  overnightGap: "隔夜跳空风险",
  weekendWatch: (type: string) => `周末${type}观察`,
  preCloseReview: "收盘前审查",
  earningsDesc: (ticker: string, date: string) => `${ticker} 财报发布于 ${date}。`,
  overnightDesc: (ticker: string, volShift: string) =>
    `${ticker} 股价波动超出正常范围，波动增幅 ${volShift}。隔夜新闻可能放大跳空风险。`,
  weekendRiskDesc: (ticker: string, score: number, trend: string) =>
    `风险评分 ${score}，${trend}趋势。周末期间无法交易应对。`,
  preCloseDesc: (ticker: string) =>
    `鉴于隔夜跳空风险，建议在收盘前审查 ${ticker} 潜在风险。`,
  earningsWhyNow: "事件临近。请在事件窗口关闭前审查潜在风险。",
  overnightWhyNow: "股价波动超出正常范围。风险趋势上升。隔夜新闻风险升高。",
  weekendWhyNow: (score: number, trend: string) =>
    `风险评分 ${score}，${trend}趋势。升高评分需要周末关注。`,
  preCloseWhyNow: "高紧急度信号激活。收盘前最后评估机会。",
};

// ── Event monitoring text ───────────────────────────────────

export const eventMonitoringZh = {
  tradingDaysUntilEarnings: (days: number) => `距财报还有 ${days} 个交易日`,
  elevatedRiskDailyReview: "高风险需要每日审查",
  upcomingEarningsPreEvent: "即将到来的财报需要事前审查",
  pendingEarningsWeekend: "待发布财报导致周末跳空风险",
  standardMonitoring: "标准监控节奏",
  dailyUntilStabilizes: "每日审查直至风险趋势稳定",
  beforeEarningsOn: (date: string) => `财报前（${date} 盘前）`,
  mondayPreMarket: (date: string) => `周一 ${date} 盘前`,
  nextTradingDay: "下一交易日收盘前",
  beforeNextEvent: "下一事件前",
};

// ── Drift service text ──────────────────────────────────────

export const driftTextZh = {
  exceedsSingleStock: (ticker: string) => `${ticker} 超过单只股票上限`,
  sectorWeightExceeds: (sector: string, weight: string, max: string, tickers: string) =>
    `${sector} 权重 ${weight} > ${max} 上限（${tickers}）`,
  cashBelowMinimum: "现金低于最低要求——无流动性缓冲用于机会性再平衡",
  restrictedSectorHeld: (sector: string) => `持有受限行业：${sector}`,
  excludedTickerHeld: (ticker: string) => `持有已排除股票：${ticker}`,
  sectorAboveTarget: (sector: string, points: number) =>
    `${sector} 占比高于目标 ${points} 个百分点`,
  currentTarget: (current: string, target: string) => `当前：${current}，目标：${target}`,
  drivenBy: (tickers: string) => `由以下推动：${tickers}`,
  partialTrimMay: "部分减仓可降低集中度风险",
  cashBelowConfig: "现金配置低于配置的最低值",
  noLiquidityBuffer: "无流动性缓冲用于机会性再平衡",
  raiseMinimum: "考虑提高现金以达到配置的最低值",
};

// ── Pipeline runner why_it_matters ──────────────────────────

export const whyItMattersZh = {
  riskLevelHigh: "风险等级为高",
  riskTrendRising: "风险趋势上升",
  isImminent: (label: string) => `${label} 即将到来`,
  approaching: (label: string) => `${label} 临近`,
  elevatedProtocol: "加强关注模式已启用",
  routineChange: "日常监控发现了一些变化",
};

// ── What-changed service description patterns ───────────────

export const whatChangedZh = {
  newsDesc: (title: string, importance: string, sentiment: string) =>
    `${title} —— ${importance}重要性${sentiment}`,
  riskScoreChange: (delta: number, newScore: number, oldScore: number) =>
    `风险评分 ${delta > 0 ? "+" : ""}${delta} 至 ${newScore}（${oldScore} → ${newScore}）`,
  volShiftDesc: (shift: string) => `短期波动增幅 +${shift}% —— 升高`,
  summaryTemplate: (positive: number, negative: number, scorePart: string) =>
    `${positive} 项正面、${negative} 项负面变化。${scorePart}`,
  scorePart: (delta: number, newScore: number) =>
    `风险评分 ${delta > 0 ? "+" : ""}${delta} 至 ${newScore}。`,
  sentimentBullish: "看涨",
  sentimentBearish: "看跌",
  sentimentNeutral: "中性",
  importanceHigh: "高",
  importanceMedium: "中",
  importanceLow: "低",
};

// ── Mock what-changed description translations ──────────────

export const mockChangeDescZh: Record<string, string> = {
  // AAPL
  "Spring event announced new AI features for iPhone — high-importance bullish event":
    "春季发布会宣布 iPhone 新 AI 功能 —— 重要的好消息事件",
  "Services revenue hit new quarterly record — high-importance bullish signal":
    "服务收入创季度新高 —— 重要的好消息信号",
  "EU opened new App Store inquiry — medium-importance bearish, manageable based on precedent":
    "欧盟对 App Store 展开新调查 —— 中等重要的坏消息，基于先例可控",
  "Analyst upgrade to Overweight citing AI catalyst":
    "分析师上调至超配，理由为 AI 推动因素",

  // NVDA
  "Blackwell Ultra GPU unveiled — high-importance bullish, reinforces AI infrastructure dominance":
    "Blackwell Ultra GPU 发布 —— 重要的好消息，巩固 AI 基础设施主导地位",
  "Cloud provider chip orders up 40% — high-importance bullish demand signal":
    "云服务商芯片订单增长40% —— 重要的好消息需求信号",
  "China antitrust scrutiny on AI chip market — medium-importance bearish, limited direct exposure":
    "中国对 AI 芯片市场展开反垄断审查 —— 中等重要的坏消息，直接影响有限",
  "Risk score stabilized at 48 (unchanged 7D). 30D trend improved from 55 to 48 (-7 points)":
    "风险评分稳定在48（7天不变）。30天趋势从55改善至48（-7分）",

  // TSLA
  "Q1 deliveries missed estimates — high-importance bearish, signaling demand weakness":
    "Q1 交付量未达预期 —— 重要的坏消息，信号指向需求疲软",
  "New SEC inquiry into Musk social media disclosures — high-importance bearish, governance risk":
    "SEC 对马斯克社交媒体披露展开新调查 —— 重要的坏消息，治理风险",
  "5D price decline of -6.42%, 1D drop of -3.18% — abnormal move flag triggered":
    "5日价格下跌 -6.42%，1日跌 -3.18% —— 股价波动超出正常范围",
  "Short-term vol shift increased to +12%, up from +7% one week ago":
    "短期波动增幅升至 +12%，一周前为 +7%",
  "Risk score rose from 65 to 78 (+13 points in 7 days). Crossed into High risk territory":
    "风险评分从65升至78（7天内+13分）。已进入高风险区域",

  // MSFT
  "Azure AI revenue grew 55% YoY — high-importance bullish, validates cloud AI thesis":
    "Azure AI 收入同比增长55% —— 重要的好消息，验证云 AI 投资逻辑",
  "Dividend raised 10%, $30B buyback announced — medium-importance bullish capital return":
    "股息提高10%，宣布300亿美元回购 —— 中等重要的好消息资本回报",
  "FTC reviewing AI partnerships — medium-importance bearish, modest headline risk":
    "FTC 审查 AI 合作 —— 中等重要的坏消息，轻微标题风险",
  "Risk score stable at 18. 30D trend improved from 24 to 18 (-6 points)":
    "风险评分稳定在18。30天趋势从24改善至18（-6分）",

  // META
  "EU GDPR fine of $1.2B — high-importance bearish, largest fine to date, sets enforcement precedent":
    "欧盟 GDPR 罚款12亿美元 —— 重要的坏消息，迄今最大罚款，树立执法先例",
  "Reality Labs losses narrowing with Quest Pro 2 traction — high-importance bullish":
    "Reality Labs 亏损收窄，Quest Pro 2 获得市场认可 —— 重要的好消息",
  "Instagram Reels ad revenue surpassed TikTok in US — high-importance bullish competitive signal":
    "Instagram Reels 广告收入在美国超越 TikTok —— 重要的好消息竞争信号",
  "Risk score rose from 44 to 52 (+8 points in 7 days) driven by EU fine. Crossed above 50 threshold.":
    "风险评分从44升至52（7天内+8分），受欧盟罚款推动。已突破50阈值。",

  // SMCI
  "10-K filing delayed again — high-importance bearish, raises Nasdaq delisting risk":
    "10-K 提交再次延迟 —— 重要的坏消息，增加纳斯达克退市风险",
  "SEC opened formal inquiry into financial reporting — high-importance bearish, elevates legal risk beyond informal review":
    "SEC 对财务报告展开正式调查 —— 重要的坏消息，法律风险升级超越非正式审查",
  "5D price decline of -8.5%, 1D drop of -4.2% — abnormal move flag triggered. Stock down 55.8% over 1Y.":
    "5日跌幅 -8.5%，1日跌 -4.2% —— 股价波动超出正常范围。1年跌幅 -55.8%。",
  "Short-term vol shift surged to +18%, highest in coverage universe. 1Y volatility at 72%.":
    "短期波动增幅飙升至 +18%，覆盖范围内最高。1年波动率72%。",
  "Risk score surged from 72 to 85 (+13 points in 7 days). Highest score in coverage universe.":
    "风险评分从72飙升至85（7天内+13分）。覆盖范围内最高评分。",

  // AMD
  "MI350 AI accelerator benchmarks rival NVIDIA in inference — high-importance bullish competitive signal":
    "MI350 AI 加速器基准测试在推理上比肩英伟达 —— 重要的好消息竞争信号",
  "$2B cloud data center contract win — high-importance bullish demand validation":
    "20亿美元云数据中心合同中标 —— 重要的好消息需求验证",
  "New US export restrictions may limit China chip sales — medium-importance bearish geopolitical risk":
    "新的美国出口限制可能制约对华芯片销售 —— 中等重要的坏消息地缘政治风险",
  "Risk score rose from 40 to 45 (+5 points in 7 days) on export restriction headline":
    "风险评分因出口限制标题从40升至45（7天内+5分）",

  // ARM
  "AI edge computing partnerships expanded with major device makers — high-importance bullish":
    "与主要设备厂商扩大 AI 边缘计算合作 —— 重要的好消息",
  "Licensing revenue surged 35% on v9 architecture adoption — high-importance bullish revenue acceleration":
    "授权收入因 v9 架构采纳激增35% —— 重要的好消息收入加速",
  "Valuation debate at 80x forward earnings — medium-importance bearish, creates headline risk":
    "80倍远期市盈率估值争议 —— 中等重要的坏消息，造成标题风险",
  "Risk score stable at 42. 30D trend improved from 50 to 42 as licensing growth reduced uncertainty.":
    "风险评分稳定在42。30天趋势从50改善至42，授权收入增长降低了不确定性。",
};

// ── Mock what-changed summary translations ──────────────────

export const mockChangeSummaryZh: Record<string, string> = {
  AAPL:
    "积极的一周。2项重要的好消息事件被1项中等看跌监管事项抵消。风险评分维持在25不变。风险态势无实质性变化。",
  NVDA:
    "积极的产品和需求推动因素；30天风险趋势从55改善至48。",
  TSLA:
    "风险评分 +13 至78。4项负面事件，股价波动超出正常范围，波动增幅翻倍。",
  MSFT:
    "平静的一周。30天风险趋势从24改善至18。待决 FTC 审查是唯一观察点。",
  META:
    "风险评分 +8 至52。欧盟罚款被强劲产品信号（Reality Labs、Reels）抵消。",
  SMCI:
    "风险评分 +13 至85。SEC 调查叠加提交延迟构成治理危机。异常波动激活，波动增幅 +18%。覆盖范围内最高风险。",
  AMD:
    "信号混合的一周。强劲产品胜利被中国出口限制风险抵消。风险评分 +5 至45。3月25日财报增加事件风险。",
  ARM:
    "积极的一周。强劲的授权和合作伙伴动能。30天风险改善。3月26日周四财报是关键即将到来的事件。",
};

// ── Mock signal description translations ────────────────────

export const mockSignalDescZh: Record<string, string> = {
  // AAPL
  "No pending high-risk events over the weekend. Normal weekend exposure.":
    "周末无待决高风险事件。正常周末风险。",
  "Risk score 25, stable trend, 0 pending regulatory or event catalysts. Low weekend gap probability.":
    "风险评分25，趋势稳定，0个待决监管或事件推动因素。周末跳空概率低。",

  // NVDA
  "NVDA Q1 FY2027 earnings report on Thu 2026-03-19. Historical post-earnings move: ±8-12%. Current implied move from options: ±10.2%.":
    "NVDA 2027财年 Q1 财报将于2026-03-19（周四）发布。历史财报后波动幅度：±8-12%。期权隐含波动幅度：±10.2%。",
  "2 trading days until earnings. Options implied move ±10.2%. Review sizing before the event window closes.":
    "距财报还有2个交易日。期权隐含波动 ±10.2%。请在事件窗口关闭前审查仓位规模。",
  "Consider reviewing NVDA position before today's close given proximity to earnings (Thu 2026-03-19).":
    "鉴于财报临近（2026-03-19 周四），建议在今日收盘前审查 NVDA 仓位。",
  "Last trading session before earnings proximity tightens. Gamma exposure increases as event window narrows.":
    "财报临近前最后一个交易时段。随着事件窗口收窄，Gamma 风险增加。",

  // TSLA
  "TSLA has abnormal move flag active with +12% vol shift. Overnight news flow could amplify gap risk at open.":
    "TSLA 股价波动超出正常范围，波动增幅 +12%。隔夜新闻流可能放大开盘跳空风险。",
  "Abnormal move flag active. 5D decline of -6.42%. SEC inquiry news still developing. Overnight headline risk elevated.":
    "股价波动超出正常范围。5日跌幅 -6.42%。SEC 调查新闻仍在发展。隔夜标题风险升高。",
  "TSLA entering weekend with risk score 78 (High), active SEC inquiry, and abnormal move flag. Weekend developments cannot be acted on until Monday.":
    "TSLA 以风险评分78（高）、进行中的 SEC 调查和异常波动进入周末。周末动态无法在周一前应对。",
  "Risk score 78, 4 negative news items, SEC inquiry pending. Weekend gap risk significantly elevated vs. normal conditions.":
    "风险评分78，4条负面新闻，SEC 调查待决。周末跳空风险显著高于正常水平。",
  "Review TSLA exposure before close. Current 1D drop: -3.18%. Abnormal move flag triggered.":
    "收盘前审查 TSLA 风险。当日跌幅：-3.18%。股价波动超出正常范围。",
  "Intraday drop -3.18% on top of -6.42% 5D decline. Vol shift +12%. Review if current portfolio allocation matches risk tolerance.":
    "日内跌 -3.18%，叠加5日 -6.42% 的跌幅。波动增幅 +12%。审查当前投资组合配置是否符合风险承受能力。",

  // MSFT
  "FTC AI partnership review pending. Regulatory announcements sometimes land on weekends. Low probability but worth noting.":
    "FTC AI 合作审查待决。监管公告有时在周末发布。概率低但值得关注。",
  "FTC review published 2026-03-13, no resolution yet. Risk score low (18) so impact likely contained, but monitor Monday open.":
    "FTC 审查于2026-03-13发布，尚无定论。风险评分低（18），影响可能可控，但需关注周一开盘。",

  // META
  "EU fine fallout still developing. Additional EU member state reactions or appeal announcements could come outside US trading hours.":
    "欧盟罚款后续影响仍在发展。欧盟成员国的额外反应或上诉公告可能在美股交易时段外发布。",
  "EU fine announced 2026-03-13. 7D risk trend rising (+8 points). Follow-on regulatory actions from individual EU states are a possibility.":
    "欧盟罚款于2026-03-13宣布。7天风险趋势上升（+8分）。各欧盟成员国可能采取后续监管行动。",
  "META carries regulatory event exposure into the weekend. EU enforcement developments may emerge before Monday open.":
    "META 携带监管事件风险进入周末。欧盟执法动态可能在周一开盘前出现。",
  "1 high-importance bearish event (EU fine) with unresolved appeal status. Risk score at 52 and trending up.":
    "1项重要的坏消息事件（欧盟罚款），上诉状态未定。风险评分52，趋势上升。",

  // SMCI
  "SMCI has abnormal move flag active with +18% vol shift. SEC inquiry developments or accounting restatement news could break outside trading hours.":
    "SMCI 股价波动超出正常范围，波动增幅 +18%。SEC 调查进展或会计重述消息可能在交易时段外出现。",
  "Abnormal move flag active. Risk score 85 (highest in universe). SEC inquiry is active and could produce overnight headlines. Filing deadline extension on Mar 31.":
    "股价波动超出正常范围。风险评分85（覆盖范围内最高）。SEC 调查进行中，可能产生隔夜标题。提交截止延期至3月31日。",
  "Review SMCI exposure before close. Stock down 4.2% today, 8.5% over 5 days. Governance risk is unresolved.":
    "收盘前审查 SMCI 风险。今日跌4.2%，5日跌8.5%。治理风险未解决。",
  "Highest risk score in universe (85). SEC inquiry active. Holding overnight carries above-normal gap risk.":
    "覆盖范围内最高风险评分（85）。SEC 调查进行中。隔夜持仓承担超常跳空风险。",

  // AMD
  "AMD Q1 FY2026 earnings report on Wed 2026-03-25. China export restrictions add above-normal guidance uncertainty. Historical post-earnings move: ±8-10%.":
    "AMD 2026财年 Q1 财报将于2026-03-25（周三）发布。中国出口限制增加超常指引不确定性。历史财报后波动幅度：±8-10%。",
  "Earnings in 7 trading days. Export restriction headline creates additional guidance risk beyond normal. Review sizing relative to event exposure.":
    "距财报还有7个交易日。出口限制标题在正常情况之外造成额外指引风险。审查相对于事件风险的仓位规模。",

  // ARM
  "ARM Q3 FY2026 earnings on Thu 2026-03-26. At 80x forward earnings, guidance sensitivity is extreme. v9 licensing growth rate is the key metric.":
    "ARM 2026财年 Q3 财报将于2026-03-26（周四）发布。80倍远期市盈率下，指引敏感度极高。v9 授权增长率是关键指标。",
  "Earnings in 8 trading days. Premium valuation means any guidance miss could trigger 15-20% drawdown. Review position sizing.":
    "距财报还有8个交易日。溢价估值意味着任何指引不及预期可能触发15-20%回撤。审查仓位规模。",
};

// ── Mock signal label translations ──────────────────────────

export const mockSignalLabelZh: Record<string, string> = {
  "Weekend Holding Review": "周末持仓审查",
  "Earnings Thu Mar 19": "财报 3月19日周四",
  "Pre-Close Review": "收盘前审查",
  "Overnight Gap Sensitivity": "隔夜跳空风险",
  "Weekend Exposure Warning": "周末风险警告",
  "Pre-Close Position Check": "收盘前仓位检查",
  "Weekend Regulatory Watch": "周末监管观察",
  "Overnight Regulatory Sensitivity": "隔夜监管敏感度",
  "Weekend Regulatory Exposure": "周末监管风险",
  "Overnight Governance Risk": "隔夜治理风险",
  "Pre-Close Position Review": "收盘前仓位审查",
  "Earnings Wed Mar 25": "财报 3月25日周三",
  "Earnings Thu Mar 26": "财报 3月26日周四",
};

// ── Pipeline-generated inbox task text ──────────────────────

/** Translate pipeline what_changed text */
export function translateWhatChanged(text: string): string {
  // Pattern: "First scan: risk score X (level)"
  const firstScan = text.match(/^First scan: risk score (\d+) \((\w+)\)$/);
  if (firstScan) {
    const levelZh: Record<string, string> = { low: "低", medium: "中", high: "高" };
    return `首次扫描：风险评分 ${firstScan[1]}（${levelZh[firstScan[2]] ?? firstScan[2]}）`;
  }
  // Pattern: "Risk score +X to Y (prev → Y)"
  const scoreChange = text.match(/^Risk score ([+-]?\d+) to (\d+) \((\d+) → (\d+)\)$/);
  if (scoreChange) {
    return `风险评分 ${scoreChange[1]} 至 ${scoreChange[2]}（${scoreChange[3]} → ${scoreChange[4]}）`;
  }
  // Pattern with semicolons - multiple changes
  if (text.includes("; ")) {
    return text.split("; ").map(translateWhatChanged).join("；");
  }
  // Pattern: title — importance-level sentiment
  const newsPattern = text.match(/^(.+?) — (high|medium|low)-importance (bullish|bearish|neutral)$/);
  if (newsPattern) {
    const impZh: Record<string, string> = { high: "高", medium: "中", low: "低" };
    const sentZh: Record<string, string> = { bullish: "看涨", bearish: "看跌", neutral: "中性" };
    const titleZh = newsTitleZh[newsPattern[1]] ?? newsPattern[1];
    return `${titleZh} —— ${impZh[newsPattern[2]] ?? newsPattern[2]}重要性${sentZh[newsPattern[3]] ?? newsPattern[3]}`;
  }
  // Pattern: "Short-term vol shift at +X% — elevated"
  const volPattern = text.match(/^Short-term vol shift at \+(\d+)% — elevated$/);
  if (volPattern) {
    return `短期波动增幅 +${volPattern[1]}% —— 升高`;
  }
  return text;
}

/** Translate pipeline why_it_matters text */
export function translateWhyItMatters(text: string): string {
  let result = text;
  result = result.replace(/Risk level is high/g, "风险等级为高");
  result = result.replace(/risk trend is rising/g, "风险趋势上升");
  result = result.replace(/elevated monitoring protocol active/g, "加强关注模式已启用");
  result = result.replace(/Change detected during routine monitoring/g, "日常监控发现了一些变化");
  result = result.replace(/(\w+ [\w ]+) is imminent/g, (_, label) => `${label} 即将到来`);
  result = result.replace(/(\w+ [\w ]+) approaching/g, (_, label) => `${label} 临近`);
  return result;
}

/** Translate priority_reason text */
export function translatePriorityReason(text: string): string {
  let result = text;
  result = result.replace(/high risk level/g, "高风险等级");
  result = result.replace(/risk trend rising/g, "风险趋势上升");
  result = result.replace(/risk score increased/g, "风险评分上升");
  result = result.replace(/abnormal move/g, "异常波动");
  result = result.replace(/event imminent/g, "事件临近");
  result = result.replace(/multiple bearish signals/g, "多个看跌信号");
  return result;
}

/** Translate brief_thesis using researchBriefZh */
export function translateBriefThesis(ticker: string, thesis: string): string {
  const zh = researchBriefZh[ticker.toUpperCase()];
  return zh?.thesis ?? thesis;
}

/** Translate triggered alert messages */
export const alertMessageZh: Record<string, string> = {
  "TSLA dropped 3.18% today, exceeding your 3% threshold.":
    "TSLA 今日跌幅 3.18%，超过您设定的 3% 阈值。",
  "TSLA risk level changed to HIGH (score: 78).":
    "TSLA 风险等级变为高（评分：78）。",
  "META: High-importance bearish news detected — EU fines Meta $1.2B over data transfer violations.":
    "META：检测到重要的坏消息新闻 —— 欧盟因数据传输违规对 Meta 罚款12亿美元。",
  "SMCI risk level changed to HIGH (score: 85). Accounting delays and SEC inquiry driving risk surge.":
    "SMCI 风险等级变为高（评分：85）。年报延期和 SEC 调查推动风险飙升。",
  "SMCI: High-importance bearish news detected — SEC opens formal inquiry into financial reporting.":
    "SMCI：检测到重要的坏消息新闻 —— SEC 对财务报告展开正式调查。",
};

/** Translate stress panel why_now text */
export function translateWhyNow(text: string): string {
  let result = text;
  // "7D risk trend rising (score X)"
  result = result.replace(/7D risk trend rising \(score (\d+)\)/g, "7天风险趋势上升（评分 $1）");
  result = result.replace(/abnormal move flag active/g, "股价波动超出正常范围");
  result = result.replace(/vol shift \+(\d+)%/g, "波动增幅 +$1%");
  result = result.replace(/(\d+) high-importance bearish events?/g, "$1 条重要的坏消息事件");
  result = result.replace(/earnings upcoming/g, "财报即将发布");
  result = result.replace(/pending event exposure/g, "待决事件风险");
  result = result.replace(/overnight gap sensitivity/g, "隔夜跳空风险");
  return result;
}

// ── News rationale translations ──────────────────────────────

export const newsRationaleZh: Record<string, string> = {
  // AAPL
  "Major product announcement with potential to drive upgrade cycle and revenue growth.":
    "重大产品发布，有望推动换机周期和收入增长。",
  "Services segment strength supports margin expansion and recurring revenue narrative.":
    "服务业务强劲，支撑利润率扩张和经常性收入叙事。",
  "Regulatory pressure could impact App Store economics, though prior fines were absorbed.":
    "监管压力可能影响 App Store 经济模型，但此前罚款已被消化。",
  "Analyst rating change reflects growing consensus on AI-driven hardware refresh.":
    "分析师评级变动反映市场对 AI 驱动硬件换新的共识增强。",
  "Supply chain data consistent with normal seasonal patterns.":
    "供应链数据符合正常季节性规律。",

  // NVDA
  "New GPU architecture reinforces NVIDIA dominance in AI infrastructure market.":
    "新 GPU 架构巩固英伟达在 AI 基础设施市场的主导地位。",
  "Demand visibility strengthened by hyperscaler commitments.":
    "超大规模云厂商承诺增强了需求可见性。",
  "China market risk; however, export restrictions already limit direct exposure.":
    "中国市场风险；但出口限制已限制了直接风险。",
  "Long-term demand thesis supports current valuation multiples.":
    "长期需求逻辑支撑当前估值倍数。",
  "Ecosystem development is positive but incremental.":
    "生态系统发展是积极的但属渐进式。",

  // TSLA
  "Delivery miss signals demand weakness and competitive pressure in EV market.":
    "交付不及预期信号指向电动车市场需求疲软和竞争压力。",
  "Executive legal risk adds governance uncertainty and headline risk.":
    "高管法律风险增加了治理不确定性和标题风险。",
  "Continued price reductions pressure automotive gross margins.":
    "持续降价对汽车毛利率构成压力。",
  "Regulatory progress on autonomy supports long-term revenue diversification.":
    "自动驾驶监管进展支撑长期收入多元化。",
  "Market share erosion in key geography reinforces competitive risk narrative.":
    "关键市场份额流失强化了竞争风险叙事。",

  // MSFT
  "Cloud AI growth rate exceeds expectations and validates enterprise AI spending trend.":
    "云 AI 增速超预期，验证企业 AI 支出趋势。",
  "Broader Copilot distribution could drive incremental ARPU growth across user base.":
    "Copilot 更广泛分发可推动用户基础的增量 ARPU 增长。",
  "Regulatory scrutiny of AI partnerships introduces modest headline risk.":
    "AI 合作监管审查带来轻微标题风险。",
  "Shareholder return program signals management confidence in cash flow durability.":
    "股东回报计划彰显管理层对现金流持久性的信心。",
  "Continued user growth is positive but largely priced in.":
    "用户持续增长是积极的但已基本反映在股价中。",

  // META
  "Narrowing losses in metaverse segment reduce drag on consolidated earnings.":
    "元宇宙业务亏损收窄，减轻对合并盈利的拖累。",
  "Short-form video monetization validates Meta's competitive positioning against TikTok.":
    "短视频变现验证了 Meta 对 TikTok 的竞争定位。",
  "Largest GDPR fine to date; sets precedent for future enforcement actions.":
    "迄今最大 GDPR 罚款；为未来执法行动树立先例。",
  "Open-source strategy builds developer ecosystem but unclear near-term monetization.":
    "开源策略构建开发者生态但近期变现路径不明。",
  "User milestone is positive but monetization timeline remains uncertain.":
    "用户里程碑是积极的但变现时间表仍不确定。",

  // GOOG
  "AI-enhanced Search strengthens core ad revenue moat and validates AI integration strategy.":
    "AI 增强搜索强化核心广告收入护城河，验证 AI 整合策略。",
  "Structural remedies could force Search distribution changes, impacting ad revenue model.":
    "结构性救济措施可能迫使搜索分发变更，影响广告收入模式。",
  "Cloud growth narrows gap with AWS and Azure, supporting diversification thesis.":
    "Cloud 增长缩小与 AWS 和 Azure 的差距，支撑多元化逻辑。",

  // AMD
  "Competitive benchmark results strengthen AMD's position in the AI accelerator market against NVIDIA dominance.":
    "竞争性基准测试结果强化了 AMD 在 AI 加速器市场对英伟达主导地位的挑战。",
  "Large contract validates enterprise demand for AMD server CPUs and AI chips in hyperscale deployments.":
    "大额合同验证了企业对 AMD 服务器 CPU 和 AI 芯片在超大规模部署中的需求。",
  "China export risk could reduce revenue from a key market, though AMD has been diversifying geographically.":
    "中国出口风险可能减少关键市场收入，但 AMD 一直在进行地域多元化。",

  // SMCI
  "Repeated filing delays raise governance red flags and risk Nasdaq delisting proceedings.":
    "反复提交延迟引发治理红旗，面临纳斯达克退市程序风险。",
  "Formal SEC inquiry elevates legal and compliance risk significantly beyond prior informal review.":
    "SEC 正式调查将法律和合规风险显著提升至此前非正式审查之上。",
  "Strong underlying demand for AI server infrastructure, but governance issues overshadow fundamentals.":
    "AI 服务器基础设施底层需求强劲，但治理问题掩盖了基本面。",

  // VOO
  "Broader market rally beyond mega-cap tech supports index-level stability and reduces concentration risk.":
    "超越超大盘科技股的更广泛市场反弹支撑指数级别稳定性，降低集中度风险。",
  "AUM milestone reflects continued passive investment flows but has no direct impact on index performance.":
    "AUM 里程碑反映被动投资资金持续流入，但对指数表现无直接影响。",

  // QQQ
  "Upcoming mega-cap tech earnings could create near-term volatility in Nasdaq-heavy portfolios.":
    "即将到来的超大盘科技股财报可能在纳斯达克权重较高的投资组合中造成近期波动。",
  "Top 7 holdings represent 45% of index weight, creating outsized sensitivity to AI sentiment shifts.":
    "前7大持仓占指数权重45%，对 AI 情绪变化形成过大敏感度。",

  // COST
  "Record renewal rate validates Costco's membership model and supports predictable recurring revenue.":
    "创纪录续约率验证了好市多会员模式，支撑可预测的经常性收入。",
  "International growth runway extends addressable market, particularly in Asia and Europe.":
    "国际增长跑道扩展了可触达市场，尤其是在亚洲和欧洲。",

  // KO
  "Dividend aristocrat status reinforced; 3.2% yield remains attractive for income-focused investors.":
    "股息贵族地位进一步巩固；3.2%收益率对收入型投资者仍具吸引力。",
  "Emerging market volume growth offsets mature market saturation and supports long-term revenue expansion.":
    "新兴市场销量增长抵消成熟市场饱和，支撑长期收入扩张。",

  // SOXL
  "Cyclical upswing amplified by 3x leverage could produce outsized gains, but also amplifies downside risk.":
    "3倍杠杆放大的周期性上行可能产生超额收益，但也放大了下行风险。",
  "Daily rebalancing decay and 3x leverage create significant tracking error over holding periods longer than one day.":
    "每日再平衡衰减和3倍杠杆在超过一天的持有期内造成显著跟踪误差。",

  // ARM
  "Edge AI partnerships broaden Arm's addressable market beyond mobile into IoT, automotive, and data center.":
    "边缘 AI 合作将 Arm 的可触达市场从移动端扩展至物联网、汽车和数据中心。",
  "v9 architecture commands higher royalty rates, directly boosting per-chip revenue for Arm's IP licensing model.":
    "v9 架构获得更高版税率，直接提升 Arm IP 授权模式的单芯片收入。",
  "Trading at 80x forward earnings, valuation debate creates headline risk even as fundamentals improve.":
    "以80倍远期市盈率交易，即使基本面改善，估值争议仍造成标题风险。",

  // AMZN
  "AWS reacceleration driven by AI workloads validates Amazon's cloud infrastructure investments.":
    "AI 工作负载驱动的 AWS 重新加速验证了亚马逊的云基础设施投资。",
  "Sustained margin improvement in retail segment signals successful cost optimization and fulfillment efficiency.":
    "零售业务持续的利润率改善信号表明成本优化和履约效率提升成功。",
  "Heavy capex investment strengthens competitive moat but pressures near-term free cash flow.":
    "大额资本支出投资强化竞争护城河但压制近期自由现金流。",
};

// ── News why_it_matters translations ─────────────────────────

export const newsWhyItMattersZh: Record<string, string> = {
  // AAPL
  "Spring event is Apple's primary product catalyst for H1. New AI features could drive an upgrade supercycle, directly impacting revenue estimates for Q3/Q4 2026.":
    "春季发布会是苹果上半年的主要产品推动因素。新 AI 功能可能推动换机超级周期，直接影响2026年 Q3/Q4 收入预期。",
  "Record Services revenue supports the margin expansion thesis. Services is now 25%+ of total revenue with 70%+ gross margins.":
    "服务收入创新高支撑利润率扩张逻辑。服务现占总收入25%以上，毛利率超70%。",
  "EU App Store scrutiny is a recurring risk. Prior fines ($1.8B total) were absorbed without material impact. Watch for structural remedy vs. monetary fine outcome.":
    "欧盟 App Store 审查是反复出现的风险。此前罚款（合计18亿美元）已被消化且无实质影响。关注结构性补救措施与货币罚款的结果。",
  "Analyst upgrade reflects consensus shift, not new information. Already reflected in recent price action.":
    "分析师上调反映共识转变，非新增信息。已反映在近期价格走势中。",
  "Supply chain data confirms normal seasonal production. No surprise signal in either direction.":
    "供应链数据确认正常季节性生产。无任何方向的意外信号。",

  // NVDA
  "Blackwell Ultra is the next architecture cycle. It determines NVDA's competitive moat for the next 12-18 months in the $100B+ AI accelerator market.":
    "Blackwell Ultra 是下一代架构周期。它决定了英伟达在1000亿美元以上 AI 加速器市场未来12-18个月的竞争护城河。",
  "40% order increase from cloud providers validates demand durability. This data point de-risks the 'AI spending cliff' bear thesis.":
    "云服务商订单增长40%验证了需求持久性。此数据点降低了'AI 支出断崖'看跌论点的风险。",
  "China antitrust is a medium-term headwind. Export restrictions already limit China revenue to ~10% of total. Manageable but creates headline volatility.":
    "中国反垄断是中期不利因素。出口限制已将中国收入限制在总收入的约10%。可控但会造成标题波动。",
  "Long-term demand forecast is consensus view. Confirms narrative but provides no new edge.":
    "长期需求预测是市场共识。确认叙事但不提供新的信息优势。",
  "Ecosystem expansion is incrementally positive for lock-in effects. Not a near-term price driver.":
    "生态系统扩展对锁定效应有渐进正面作用。非近期股价驱动因素。",

  // TSLA
  "Delivery miss is the highest-signal data point for TSLA. It directly impacts revenue, margin, and the demand narrative. Miss occurred amid rising competition from BYD, Hyundai, and VW in key markets.":
    "交付不及预期是 TSLA 最高信号强度的数据点。直接影响收入、利润率和需求叙事。在比亚迪、现代和大众在关键市场竞争加剧的背景下出现。",
  "SEC inquiry adds governance risk premium. Musk-related legal actions historically cause 5-10% drawdowns. This is the 3rd SEC action in 18 months.":
    "SEC 调查增加治理风险溢价。马斯克相关法律行动历史上导致5-10%回撤。这是18个月内第3次 SEC 行动。",
  "China price cuts confirm margin pressure. Automotive gross margin has contracted from 25% to 17% over 4 quarters. Each round of cuts reduces earnings estimates.":
    "中国降价确认利润率压力。汽车毛利率在4个季度内从25%收缩至17%。每轮降价都会下调盈利预期。",
  "Robotaxi permits are the key long-term value driver. Progress is genuine but revenue contribution is 2+ years out. Does not offset near-term delivery weakness.":
    "Robotaxi 许可是关键长期价值驱动力。进展真实但收入贡献在2年以上之后。无法抵消近期交付疲软。",
  "European market share loss to third position confirms competitive pressure is global, not just China. Reinforces the delivery miss narrative.":
    "欧洲市场份额跌至第三确认竞争压力是全球性的，不仅限于中国。强化了交付不及预期的叙事。",

  // MSFT
  "Azure AI growth at 55% YoY is the most important single metric for MSFT valuation. It validates that enterprise AI spending is real and MSFT is capturing share vs. AWS and GCP.":
    "Azure AI 同比增长55%是 MSFT 估值最重要的单一指标。验证企业 AI 支出是真实的，且 MSFT 正在抢占 AWS 和 GCP 的份额。",
  "Copilot expansion to all Office 365 tiers broadens the addressable base from enterprise to SMB. Incremental ARPU uplift of $10-30/user/month is material at 400M+ user scale.":
    "Copilot 扩展至所有 Office 365 层级将可触达基础从企业扩展至中小企业。每用户每月增量 ARPU 提升10-30美元在4亿以上用户规模下影响显著。",
  "FTC review creates a small overhang. Historical precedent: FTC reviews of MSFT partnerships have not resulted in structural remedies. Monitor but low probability of material impact.":
    "FTC 审查造成小幅压力。历史先例：FTC 对 MSFT 合作的审查未导致结构性补救。需关注但实质影响概率低。",
  "Dividend and buyback increase is a confirmation of management confidence but is expected given MSFT's cash generation. Already priced in.":
    "股息和回购增加确认管理层信心，但鉴于 MSFT 现金生成能力属预期之内。已反映在股价中。",
  "Teams user growth is a lagging indicator. The 400M MAU milestone is positive for ecosystem lock-in but doesn't drive incremental revenue surprise.":
    "Teams 用户增长是滞后指标。4亿 MAU 里程碑对生态锁定积极但不会带来增量收入惊喜。",

  // META
  "Largest GDPR fine in history at $1.2B. Sets enforcement precedent that could affect META's data-driven ad targeting model across the EU. Potential for cascading fines from individual member states.":
    "史上最大 GDPR 罚款12亿美元。树立执法先例，可能影响 META 在欧盟的数据驱动广告定向模型。各成员国可能跟进处罚。",
  "Reality Labs loss narrowing is a positive inflection point. Losses peaked at $4.6B/quarter and are now trending down. Reduces the drag on consolidated EPS by ~$0.50/share annually if trend continues.":
    "Reality Labs 亏损收窄是积极的拐点。亏损峰值为每季46亿美元，现呈下降趋势。若趋势持续，每年可减少对合并 EPS 约0.50美元/股的拖累。",
  "Reels surpassing TikTok in US ad revenue validates META's short-form video pivot. This is the key competitive battleground for attention and ad dollars in 2026.":
    "Reels 在美国广告收入超越 TikTok 验证了 META 的短视频转型。这是2026年争夺用户注意力和广告收入的关键竞争战场。",
  "Open-source LLM strategy builds developer goodwill and ecosystem, but monetization path is unclear. Strategic value, not a near-term P&L driver.":
    "开源大语言模型策略建立开发者好感和生态，但变现路径不明。具有战略价值，非近期损益驱动因素。",
  "Threads DAU milestone shows platform viability but monetization is nascent. Twitter/X competitive positioning is the narrative, not revenue contribution.":
    "Threads DAU 里程碑展示平台可行性但变现尚处早期。与 Twitter/X 的竞争定位是叙事重点，非收入贡献。",

  // GOOG
  "AI Search engagement increase directly validates Alphabet's core revenue engine. 15% engagement lift could translate to meaningful ad revenue uplift in coming quarters as advertisers respond to higher user interaction rates.":
    "AI 搜索互动量增长直接验证了 Alphabet 的核心收入引擎。15%的互动提升可能在未来几个季度转化为可观的广告收入增长，随广告主响应更高的用户交互率。",
  "DOJ antitrust remedy phase is the highest-stakes regulatory event for GOOG. Structural remedies (browser choice screen, default search unbundling) could impact $100B+ in annual Search revenue. Timeline extends into 2027.":
    "DOJ 反垄断救济阶段是 GOOG 面临的最高利害关系监管事件。结构性救济措施（浏览器选择界面、默认搜索解绑）可能影响超1000亿美元的年度搜索收入。时间线延伸至2027年。",
  "Cloud revenue acceleration to $12B run rate narrows the gap with AWS ($25B) and Azure ($18B). Validates Alphabet's multi-cloud AI strategy and reduces Search dependency.":
    "Cloud 收入加速至120亿美元年化规模缩小了与 AWS（250亿美元）和 Azure（180亿美元）的差距。验证了 Alphabet 的多云 AI 策略并降低搜索依赖。",

  // AMD
  "MI350 benchmark parity with NVIDIA in inference is the most important competitive data point for AMD's AI chip strategy. If validated in production, it could break NVIDIA's near-monopoly in data center AI.":
    "MI350 在推理上与英伟达基准持平是 AMD AI 芯片策略最重要的竞争数据点。若在量产中得到验证，可能打破英伟达在数据中心 AI 领域的近垄断地位。",
  "$2B contract win is the largest single data center deal in AMD history. It validates enterprise willingness to adopt AMD for mission-critical AI workloads, not just cost-sensitive deployments.":
    "20亿美元合同是 AMD 历史上最大的单笔数据中心交易。验证了企业愿意在关键 AI 工作负载中采用 AMD，而不仅是成本敏感型部署。",
  "China export restrictions could reduce AMD's addressable market by 10-15%. However, AMD has been diversifying toward non-China customers. Impact depends on final regulation text.":
    "中国出口限制可能将 AMD 可触达市场缩减10-15%。但 AMD 一直在向非中国客户多元化。影响取决于最终法规文本。",

  // SMCI
  "SEC formal inquiry is the most consequential event for SMCI. If accounting irregularities are confirmed, potential outcomes include financial restatement, Nasdaq delisting, or executive liability. This is an existential-level risk.":
    "SEC 正式调查是 SMCI 最具影响力的事件。若会计违规得到确认，潜在后果包括财务重述、纳斯达克退市或高管责任。这是存亡级别的风险。",
  "Repeated 10-K filing delay compounds governance concerns. Nasdaq has compliance deadlines — continued delays risk automatic delisting proceedings regardless of SEC inquiry outcome.":
    "反复的 10-K 提交延迟加剧治理担忧。纳斯达克有合规截止日期——持续延迟可能导致自动退市程序，无论 SEC 调查结果如何。",
  "80% YoY server shipment growth shows underlying demand is strong. However, if financial statements require restatement, reported revenue and margins may be unreliable. Fundamentals are overshadowed by governance risk.":
    "服务器出货量同比增长80%显示底层需求强劲。但若财务报表需要重述，报告的收入和利润率可能不可靠。基本面被治理风险掩盖。",

  // ARM
  "Edge AI partnerships expand Arm's total addressable market from $20B (mobile) to $80B+ (mobile + IoT + automotive + data center). This is the key growth narrative for the next 3-5 years.":
    "边缘 AI 合作将 Arm 的总可触达市场从200亿美元（移动端）扩展至800亿美元以上（移动+物联网+汽车+数据中心）。这是未来3-5年的关键增长叙事。",
  "35% licensing revenue growth driven by v9 architecture is the single most important fundamental metric. Higher royalty rates per chip directly flow to bottom line given Arm's capital-light model.":
    "v9 架构驱动的35%授权收入增长是最重要的单一基本面指标。鉴于 Arm 资本轻量化模式，更高的单芯片版税率直接流入底线。",
  "At 80x forward earnings, valuation is the primary risk. Any guidance miss at upcoming earnings could trigger a 15-20% correction. Growth must continue at 30%+ to justify premium.":
    "80倍远期市盈率下，估值是主要风险。即将到来的财报中任何指引不及预期可能触发15-20%的修正。增长必须维持30%以上才能支撑溢价。",

  // AMZN
  "AWS reacceleration to 22% growth on AI workloads is the most important metric for AMZN valuation. AWS generates ~65% of operating income. AI-driven growth validates the $100B+ capex investments.":
    "AWS 在 AI 工作负载推动下增速重新加速至22%是 AMZN 估值最重要的指标。AWS 贡献约65%的运营利润。AI 驱动的增长验证了超1000亿美元的资本支出投资。",
  "Third consecutive quarter of retail margin improvement signals sustainable cost discipline, not one-time savings. Operating margin expansion from 2% to 5% in retail is worth ~$15B annually.":
    "零售利润率连续第三个季度改善信号表明这是可持续的成本纪律，而非一次性节约。零售运营利润率从2%扩展至5%每年价值约150亿美元。",
  "$15B logistics investment strengthens same-day delivery moat but pressures near-term FCF. Market will watch for payback period data in earnings calls.":
    "150亿美元物流投资强化当日达护城河但压制近期自由现金流。市场将关注财报电话会中的回收期数据。",
};

// ── Protocol why_triggered_now translations ──────────────────

export const protocolWhyTriggeredZh: Record<string, string> = {};

/** Translate protocol why_triggered_now dynamic text */
export function translateWhyTriggeredNow(text: string): string {
  // Pattern: "Triggered by score X, rising trend on 7D and 30D, abnormal move flag."
  const elevated = text.match(/^Triggered by (.+)\.$/);
  if (elevated) {
    let parts = elevated[1];
    parts = parts.replace(/score (\d+)/g, "评分 $1");
    parts = parts.replace(/rising trend on 7D and 30D/g, "7天和30天趋势上升");
    parts = parts.replace(/abnormal move flag/g, "异常波动");
    return `由${parts}触发。`;
  }
  // Pattern: "Upcoming EVENT on DATE within event-watch threshold."
  const eventDriven = text.match(/^Upcoming (.+?) on (.+?) within event-watch threshold\.$/);
  if (eventDriven) {
    return `即将到来的${eventDriven[1]}于${eventDriven[2]}，处于事件观察窗口内。`;
  }
  // Pattern: "Pending EVENT with weekend gap exposure."
  const weekendGap = text.match(/^Pending (.+?) with weekend gap exposure\.$/);
  if (weekendGap) {
    return `待决${weekendGap[1]}存在周末跳空风险。`;
  }
  // Pattern: "Score X, stable/rising/falling trends, no pending high-impact events."
  const normal = text.match(/^Score (\d+), (\w+) trends, no pending high-impact events\.$/);
  if (normal) {
    const trendZh: Record<string, string> = { stable: "稳定", rising: "上升", falling: "下降" };
    return `评分 ${normal[1]}，趋势${trendZh[normal[2]] ?? normal[2]}，无待决高影响事件。`;
  }
  return text;
}

// ── Protocol next_review translations ────────────────────────

export const protocolNextReviewZh: Record<string, string> = {
  "Daily until risk trend stabilizes": "每日审查直至风险趋势稳定",
  "Before next event": "下一事件前",
};

/** Translate protocol next_review dynamic text */
export function translateNextReview(text: string): string {
  // Direct match
  if (protocolNextReviewZh[text]) return protocolNextReviewZh[text];
  // Pattern: "Before EVENT on DATE (pre-market)"
  const beforeEvent = text.match(/^Before (.+?) on (.+?) \(pre-market\)$/);
  if (beforeEvent) {
    return `${beforeEvent[1]}前（${beforeEvent[2]} 盘前）`;
  }
  // Pattern: "Monday DATE pre-market"
  const mondayPre = text.match(/^Monday (.+?) pre-market$/);
  if (mondayPre) {
    return `周一 ${mondayPre[1]} 盘前`;
  }
  // Pattern: "Monday DATE market open"
  const mondayOpen = text.match(/^Monday (.+?) market open$/);
  if (mondayOpen) {
    return `周一 ${mondayOpen[1]} 开盘`;
  }
  // Pattern: "Before close today"
  if (text === "Before close today") return "今日收盘前";
  // Pattern: "Before next event"
  if (text === "Before next event") return "下一事件前";
  return text;
}

// ── Derived trend_explanation_derived translations ────────────

export const derivedTrendZh: Record<string, string> = {
  "7-day score flat at 25. 30-day trend stable.":
    "7天评分持平于25。30天趋势稳定。",
  "7-day score flat at 48. 30-day trend improving.":
    "7天评分持平于48。30天趋势改善。",
  "7-day score +13 to 78 (from 65). 30-day trend worsening.":
    "7天评分 +13 至78（从65）。30天趋势恶化。",
  "7-day score flat at 18. 30-day trend improving.":
    "7天评分持平于18。30天趋势改善。",
  "7-day score +8 to 52 (from 44). 30-day trend stable.":
    "7天评分 +8 至52（从44）。30天趋势稳定。",
  "7-day score flat at 22. 30-day trend stable.":
    "7天评分持平于22。30天趋势稳定。",
  "7-day score +5 to 45 (from 40). 30-day trend stable.":
    "7天评分 +5 至45（从40）。30天趋势稳定。",
  "7-day score +13 to 85 (from 72). 30-day trend worsening.":
    "7天评分 +13 至85（从72）。30天趋势恶化。",
  "7-day score flat at 8. 30-day trend stable.":
    "7天评分持平于8。30天趋势稳定。",
  "7-day score flat at 15. 30-day trend improving.":
    "7天评分持平于15。30天趋势改善。",
  "7-day score flat at 12. 30-day trend stable.":
    "7天评分持平于12。30天趋势稳定。",
  "7-day score flat at 10. 30-day trend stable.":
    "7天评分持平于10。30天趋势稳定。",
  "7-day score +7 to 75 (from 68). 30-day trend stable.":
    "7天评分 +7 至75（从68）。30天趋势稳定。",
  "7-day score flat at 42. 30-day trend improving.":
    "7天评分持平于42。30天趋势改善。",
  "7-day score flat at 20. 30-day trend stable.":
    "7天评分持平于20。30天趋势稳定。",
};

/** Translate dynamically generated trend_explanation_derived text */
export function translateTrendExplanation(text: string): string {
  // Direct match
  if (derivedTrendZh[text]) return derivedTrendZh[text];
  // Parse and translate pattern by pattern
  let result = text;
  // "7-day score flat at X"
  result = result.replace(/7-day score flat at (\d+)/g, "7天评分持平于 $1");
  // "7-day score +/-X to Y (from Z)"
  result = result.replace(/7-day score ([+-]\d+) to (\d+) \(from (\d+)\)/g, "7天评分 $1 至 $2（从 $3）");
  // "Current score X"
  result = result.replace(/Current score (\d+)/g, "当前评分 $1");
  // "30-day trend improving"
  result = result.replace(/30-day trend improving/g, "30天趋势改善");
  // "30-day trend worsening"
  result = result.replace(/30-day trend worsening/g, "30天趋势恶化");
  // "30-day trend stable"
  result = result.replace(/30-day trend stable/g, "30天趋势稳定");
  return result;
}

// ── Protocol label translations ──────────────────────────────

export const protocolLabelZh: Record<string, string> = {
  "Elevated Risk Monitoring": "加强关注",
  "Event-Driven Watch": "事件关注模式",
  "Weekend Gap Caution": "周末风险关注",
  "Normal Monitoring": "正常关注",
};

// ── Countdown label translations ─────────────────────────────

/** Translate relative_countdown_label (e.g. "2 trading days until Earnings") */
export function translateCountdownLabel(text: string): string {
  const m = text.match(/^(\d+) trading days? until (.+)$/);
  if (m) {
    return `距${m[2]}还有 ${m[1]} 个交易日`;
  }
  return text;
}
