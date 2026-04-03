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
  AAPL: "这周和这个月的风险评分都在25左右，没什么变化，挺稳的。",
  NVDA: "这周评分稳在48。这个月从55降到了48，波动在收窄，整体在好转。",
  TSLA: "这周风险评分从65蹿到78，主要是波动加大加上坏消息一直在出。一个月趋势也从58在往上走。",
  MSFT: "这周评分稳在18。这个月从24降到18，市场在趋于平稳。",
  META: "这周风险评分从44升到52，欧盟罚单是主因。一个月来看在50附近，之前的好消息抵了一部分影响。",
  GOOG: "这周和这个月评分都稳在22。反垄断是长期问题，市场已经消化了。",
  AMD: "这周评分因为中国出口限制的消息从40升到45。一个月来看在45附近稳住了，好的产品消息抵了地缘政治的影响。",
  SMCI: "这周评分从72飙到85，SEC 调查让大家对会计问题更担心了。一个月趋势也从60在往上走，治理问题是最大的风险来源。",
  VOO: "风险评分一直稳在8，指数天然的分散化帮助抹平了个股的波动。",
  QQQ: "这周评分持平在15。一个月评分从20降到15，科技股财报季的担心在缓解。",
  COST: "两个时间段评分都稳在12，防御型表现一贯稳定，没什么变化。",
  KO: "两个时间段评分都稳在10。作为股息贵族加防御行业，底线很稳。",
  SOXL: "这周评分随着半导体行业波动加大从68升到75。一个月看在72附近，这个风险是3倍杠杆自带的，不是什么新问题。",
  ARM: "这周评分稳在42。一个月从50降到42，版税收入增长让基本面更确定了一些。",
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
    performance_snapshot: "NVDA 今日涨2.14%，5日涨5.67%，1月涨8.23%，1年涨95.41%，报$878.35。AI 投入热潮在持续推着股价走。",
    news_events_summary: "好消息不少：Blackwell Ultra GPU 发布了，云厂商订单涨了40%。中国反垄断审查算个风险点，但出口限制早就摆在那了，实际影响不大。",
    risk_signals_summary: "风险中等，评分48。波动率偏高（45%）、最大回撤-22.4%，但强劲的涨势抵了这些风险。7天趋势稳定，30天在改善。",
    confidence_rationale: "历史数据完整。但财报还没出，业绩指引也还没更新，所以数据可信度暂时只能算中等。",
  },
  TSLA: {
    business_overview: "特斯拉设计、制造和销售电动汽车、储能系统和太阳能产品。收入以汽车销售为主，能源发电和储能贡献日益增长。",
    performance_snapshot: "TSLA 今日跌3.18%，5日跌6.42%，1月跌12.55%，1年跌8.73%，报$184.22。交付不及预期加上竞争压力，跌得比较狠。",
    news_events_summary: "坏消息一堆：Q1 交付没达标、SEC 查马斯克、中国降价、欧洲份额下滑。唯一的好消息是 Robotaxi 许可有点进展。",
    risk_signals_summary: "风险等级为高，评分78。波动率高（58%），最大回撤严重（-34.2%），短期波动增幅+12%，4条负面新闻含2条重要的坏消息事件。股价波动超出正常范围。7天和30天风险趋势均上升。",
    confidence_rationale: "所有数据源可用。大量新闻（4条负面、1条正面）提供了强信号。风险指标明确无歧义。SEC 调查已确认，非推测。",
  },
  MSFT: {
    business_overview: "微软开发软件、云服务和设备。主要业务包括智能云（Azure）、生产力（Office 365、LinkedIn）和个人计算（Windows、Surface、游戏）。Azure 是主要增长引擎。",
    performance_snapshot: "MSFT 今日涨0.31%，5日涨0.87%，1月涨1.45%，1年涨12.36%，报$415.80。稳定的低波动率增长，符合大盘蓝筹品质特征。",
    news_events_summary: "好消息居多：Azure AI 收入同比涨55%、Copilot 在扩展、股东回报增加。FTC 审查 AI 合作算个小风险，但实际影响的概率很低。",
    risk_signals_summary: "风险低，评分18。波动率最低（21%），回撤也浅（-9.3%），风险趋势在改善。是我们关注的股票里风险最低的。",
    confidence_rationale: "数据齐全，蓝筹特征信号一致。FTC 审查是唯一的不确定点，但实际影响概率低。",
  },
  META: {
    business_overview: "Meta Platforms 运营社交网络服务，包括 Facebook、Instagram、WhatsApp 和 Messenger。收入以广告为主。Reality Labs 致力于元宇宙/AR/VR。",
    performance_snapshot: "META 今日跌1.05%，5日跌2.33%，1月涨3.18%，1年涨42.67%，报$512.47。强劲1年上升趋势中的短期回调。",
    news_events_summary: "好坏掺半：Reality Labs 亏损收窄、Reels 广告收入在美国超过 TikTok 是好消息，但欧盟开了12亿美元的罚单。开源 LLM 发布短期影响不大。",
    risk_signals_summary: "风险中等，评分52。波动率38%、回撤-18.7%。欧盟罚单让7天风险趋势上升了，但30天看还是稳的。",
    confidence_rationale: "罚款金额确认了（12亿美元），但上诉和其他欧盟国家的反应还没出来，所以可信度暂时中等。",
  },
  GOOG: {
    business_overview: "Alphabet 运营 Google 搜索、YouTube、Google Cloud 及其他科技业务。搜索广告仍是主要收入来源（约57%），Cloud（约11%）是增长最快的业务。公司正在所有产品线上大力投入 AI。",
    performance_snapshot: "GOOG 今日涨0.85%，5日涨2.1%，1月涨4.5%，1年涨28.3%，报$178.50。靠 AI 搜索和 Cloud 加速，涨得挺稳的。",
    news_events_summary: "AI Overviews 让搜索互动量提升了15%，是个重要好消息。DOJ 反垄断是大风险但短期不会落地。Cloud 收入年化到了120亿美元，业务更多元了。",
    risk_signals_summary: "风险低，评分22。波动率26%可控，回撤也温和（-14.2%）。反垄断是长期问题，市场已经消化了。",
    confidence_rationale: "数据齐全可靠。反垄断时间线有据可查，搜索互动数据是第一手的，Cloud 收入来自财报。",
  },
  AMD: {
    business_overview: "AMD 设计和销售半导体产品，包括 CPU（Ryzen、EPYC）、GPU（Radeon、Instinct）和自适应计算芯片（Xilinx）。公司在 CPU 领域与英特尔竞争，在 AI 加速器领域与英伟达竞争。数据中心业务是主要增长引擎。",
    performance_snapshot: "AMD 今日涨1.45%，5日涨3.8%，1月跌5.2%，1年涨15.6%，报$162.80。好消息和坏消息混着来，所以股价也在震荡。",
    news_events_summary: "MI350 跑分比肩英伟达、拿下20亿美元云合同是好消息。中美出口限制会影响中国市场收入，但整体影响可控。",
    risk_signals_summary: "风险中等，评分45。波动率偏高（42%），回撤也不小（-28.5%）。出口限制消息让7天趋势上升了，加上财报要来，事件风险在增加。",
    confidence_rationale: "跑分数据来自独立来源，合同金额有报道但还没进财报。出口限制细则还没最终确定，所以可信度暂时中等。",
  },
  SMCI: {
    business_overview: "超微电脑设计和制造高性能服务器和存储解决方案，专注于 AI/ML 工作负载。公司为数据中心提供 GPU 优化服务器平台，是 AI 基础设施建设的关键参与者。",
    performance_snapshot: "SMCI 今日跌4.2%，5日跌8.5%，1月跌22.3%，1年跌55.8%，报$42.15。跌得很惨，主要是会计和治理问题搞的，实际上 AI 服务器需求还是很强。",
    news_events_summary: "大问题集中在治理层面：年报又延迟了、SEC 正式调查了，这是生存级别的风险。AI 服务器出货量涨了80%说明需求没问题，但合规问题太大，好消息被盖住了。",
    risk_signals_summary: "风险高，评分85。波动率极高（72%），回撤深达-65.3%，股价波动超出正常范围。是我们关注的所有股票里风险最高的。",
    confidence_rationale: "SEC 调查确认了但范围和结果还不确定。审计问题没解决之前，连收入数据都可能不太可靠。可信度只能算中等。",
  },
  VOO: {
    business_overview: "Vanguard S&P 500 ETF 追踪标普500指数，提供对500家美国大盘公司的分散化投资。费率仅0.03%，是获取美国股票市场广泛投资最具成本效率的方式之一。",
    performance_snapshot: "VOO 今日涨0.15%，5日涨0.8%，1月涨1.2%，1年涨22.5%，报$498.20。涨得稳，不只是大科技股在涨，参与面更广了。",
    news_events_summary: "市场参与面在拓宽，对指数是好事。AUM 破了5000亿美元，被动投资的趋势还在继续。没有什么大的坏消息。",
    risk_signals_summary: "风险低，评分8。波动率极低（14%），回撤很浅（-6.2%），零负面新闻。500只股票分散投资，是关注列表里风险最低的。",
    confidence_rationale: "指数级别数据很可靠。500只股票的分散化帮助过滤掉了个股噪音。没有什么大事件可能改变风险状况。",
  },
  QQQ: {
    business_overview: "Invesco QQQ Trust 追踪纳斯达克100指数，提供对纳斯达克最大100家非金融公司的投资。科技权重较大，前几大持仓包括苹果、微软、英伟达、亚马逊和 Meta。",
    performance_snapshot: "QQQ 今日涨0.42%，5日涨1.5%，1月涨2.8%，1年涨30.1%，报$485.60。靠 AI 和科技股的势头，跑赢了标普500。",
    news_events_summary: "科技财报季快到了，可能带来短期波动。前7大持仓占比太高是个结构性的集中度风险，但整体环境对科技股还是有利的。",
    risk_signals_summary: "风险低，评分15。波动率18%，回撤-8.5%都不算大。AI 相关持仓的集中度是主要担忧。财报季担心在缓解，30天趋势在改善。",
    confidence_rationale: "指数成分和权重数据公开可靠。集中度指标为事实数据。财报日历已知。无冲突数据源。",
  },
  COST: {
    business_overview: "好市多经营会员制仓储式连锁店。收入以高销量低利润率的商品销售为主，辅以高利润率的会员费。公司在全球运营870多家仓储门店。",
    performance_snapshot: "COST 今日涨0.22%，5日涨0.5%，1月涨3.1%，1年涨35.2%，报$912.30。一直稳稳地跑赢，会员模式确实扛得住。",
    news_events_summary: "会员续约率93%创了记录，说明商业模式很扎实。国际扩张计划再开12家新店，增长空间还有。最近没什么坏消息。",
    risk_signals_summary: "风险低，评分12。波动率16%，回撤-7.8%，零负面新闻。必需消费品的防御特征在市场不确定时很有价值。",
    confidence_rationale: "会员数据来自公司文件，扩张计划已确认有资金。运营指标一直很稳定，数据可靠。",
  },
  KO: {
    business_overview: "可口可乐在全球制造和分销饮料，包括碳酸软饮料、水、果汁和能量饮料。公司通过全球装瓶合作伙伴网络运营，约70%的收入来自国际市场。",
    performance_snapshot: "KO 今日跌0.18%，5日跌0.3%，1月涨1.5%，1年涨8.2%，报$62.45。波动很小，典型的防御型股息股走势。",
    news_events_summary: "连续第64年加股息，追求分红的投资者会喜欢。新兴市场销量增长不错，长期收入来源更多元了。没什么坏消息。",
    risk_signals_summary: "风险低，评分10。波动率极低（12%），回撤极小（-5.1%），零负面新闻。风险仅次于 VOO，排第二低。",
    confidence_rationale: "股息记录是硬数据，销量数据来自季度财报。商业模式稳定好预测，所有数据都很可靠。",
  },
  SOXL: {
    business_overview: "Direxion 半导体多头3倍 ETF 寻求 ICE 半导体指数每日投资回报的300%。提供对半导体行业的放大投资，但在较长持有期内存在显著杠杆衰减风险。",
    performance_snapshot: "SOXL 今日涨3.5%，5日涨8.2%，1月跌12.5%，1年涨22.8%，报$28.90。涨跌都很猛，3倍杠杆把半导体的波动放大了。",
    news_events_summary: "半导体周期在扩张，对杠杆持仓有利。但3倍杠杆每天重置带来的结构性衰减是个持续存在的风险。",
    risk_signals_summary: "风险高，评分75。波动率极高（85%），回撤深达-52.4%。这个风险是3倍杠杆自带的，不是某个事件造成的。只适合短期操作。",
    confidence_rationale: "ETF 机制很清楚，半导体周期判断是市场共识。但杠杆 ETF 持有超过几天就会因为复利效应变得不好预测，所以可信度中等。",
  },
  ARM: {
    business_overview: "Arm Holdings 设计和授权处理器架构，广泛应用于几乎所有智能手机以及不断扩展的物联网、汽车和数据中心芯片。收入来自前期授权费和按芯片计收的版税，形成资本轻量化、高利润率的商业模式。",
    performance_snapshot: "ARM 今日涨2.1%，5日涨5.3%，1月涨8.7%，1年涨85.4%，报$145.20。AI 边缘计算的故事和 v9 架构版税的提升，推着股价一路走高。",
    news_events_summary: "AI 边缘计算合作扩大了、授权收入涨了35%，这些都在验证增长逻辑。80倍市盈率的估值争议是个风险，但也说明市场给了很高的增长预期。",
    risk_signals_summary: "风险中等，评分42。波动率偏高（48%），回撤-25.8%——成长股的正常表现。版税收入增长让不确定性降低了一些，30天趋势在改善。估值是最大的风险点。",
    confidence_rationale: "授权收入来自财报，合作公告已确认。但财报快到了，加上高估值对指引特别敏感，所以可信度中等。",
  },
  AMZN: {
    business_overview: "亚马逊经营电商、云计算（AWS）、数字广告和娱乐业务。AWS 是利润引擎（约占运营利润的65%），零售提供规模和客户获取。广告是按利润率贡献增长最快的业务。",
    performance_snapshot: "AMZN 今日涨0.65%，5日涨1.8%，1月涨5.2%，1年涨32.5%，报$192.30。各项业务都不错，AWS 加速和零售利润改善是两个主力。",
    news_events_summary: "AWS 增速回到22%是最大的好消息，主要靠 AI 工作负载。零售利润率连续3个季度在改善。150亿美元物流投资会压一点短期现金流，但长期对护城河有利。",
    risk_signals_summary: "风险低，评分20。波动率22%，回撤-11.3%，零负面新闻。AWS + 零售 + 广告多条线，天然对冲，不太容易一起出问题。",
    confidence_rationale: "AWS 数据来自财报，零售利润率改善已经连续多个季度验证了，物流投资也确认有资金。数据可靠一致。",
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
      "苹果目前比较稳，风险不高。好消息是春季发布会带来了新 AI 功能的预期，坏消息是欧盟又在查 App Store 的合规问题——但这对苹果来说已经是老生常谈了，影响有限。服务业务继续赚钱，撑着整体基本面。",
    what_changed_summary:
      "这周风险评分基本没动（20→22），就是欧盟那边有点小动静。服务收入创了新高，算是个好消息。",
    risks: [
      {
        statement: "欧盟反复查，合规成本可能慢慢累积",
        evidence: [
          "3月14日欧盟又开了一个 App Store 合规审查",
          "之前欧盟总共罚了18亿美元，但没怎么影响利润",
          "2026年 Q2 还有一轮新的《数字市场法》执法",
        ],
      },
      {
        statement: "中国市场 iPhone 卖得不太好",
        evidence: [
          "2026年 Q1 中国 iPhone 出货量同比降了3%",
          "华为、小米在高端市场抢了不少份额",
        ],
      },
    ],
    catalysts: [
      {
        statement: "春季发布会的 AI 功能可能带动一波换机潮",
        evidence: [
          "发布会定在下周",
          "Apple Intelligence 要扩展到3个新品类",
          "分析师觉得如果 AI 功能打动人，iPhone 销量能涨8-12%",
        ],
      },
      {
        statement: "服务业务越来越赚钱",
        evidence: [
          "最新一季服务收入创了历史新高",
          "服务毛利率超过70%，公司历史最高",
          "付费订阅用户已经超过10亿",
        ],
      },
    ],
  },

  NVDA: {
    thesis:
      "英伟达的基本面没问题——AI 投入在加速，Blackwell 量产比预期还快。但问题是财报马上要来了，历史上每次财报后股价波动都在 ±8-15%，方向不确定。现在是基本面很强但短期事件风险很集中的状态。",
    what_changed_summary:
      "风险评分稳定在48。过去5天涨了5.67%，说明有资金在财报前布局。波动率也在升高，市场在给近期的不确定性定价。",
    check_summary: "财报前想想你的仓位大小——结果出来后评分可能会大变。",
    risks: [
      {
        statement: "财报出来后股价可能大幅跳动",
        evidence: [
          "财报2个交易日后发布（2026-03-19 周四）",
          "最近6次财报后股价波动 ±8-15%",
          "期权市场定价的隐含波动是 ±10.2%",
          "短期波动率比平时高出 +6%",
        ],
      },
      {
        statement: "如果 AI 资本支出放缓，估值会被压缩",
        evidence: [
          "有3家大型云厂商的 CFO 在电话会上提到要审视资本支出效率",
          "NVDA 现在35倍远期市盈率，股价已经包含了持续高增长的预期",
        ],
      },
    ],
    catalysts: [
      {
        statement: "数据中心收入指引可能比预期更好",
        evidence: [
          "Blackwell 量产进度超前",
          "这个月有2家大型云厂商宣布扩大采购",
          "市场对数据中心收入的预期可能低了5-8%",
        ],
      },
    ],
  },

  TSLA: {
    thesis:
      "特斯拉最近不太平——管理层被 SEC 调查，同时 Q1 交付量没达标，竞争对手还在抢市场。风险评分一周内从65蹿到了78，股价波动也超出了正常范围，需要重点盯着。",
    what_changed_summary:
      "风险评分一周从65飙到78，是目前持仓里变动最大的。Q1 交付不及预期加上 SEC 调查，单日跌3.18%、5天跌6.42%，风险直接进入高位区间。",
    check_summary: "看看管理层的问题和交付压力是在好转还是继续恶化。",
    risks: [
      {
        statement: "管理层和监管压力同时来了",
        evidence: [
          "SEC 3月14日对马斯克社交媒体发言展开调查",
          "Q1 交付量没达标，说明需求可能在走弱（3月15日）",
          "风险评分7天内涨了13分（65→78）",
          "4条负面新闻，其中2条是重大利空",
        ],
      },
      {
        statement: "股价跌得比较急，可能在形成趋势反转",
        evidence: [
          "1天跌3.18%，5天跌6.42%，1个月跌12.55%",
          "股价波动已经超出正常范围",
          "短期波动率增幅 +12%，是持仓里最高的",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Robotaxi 如果拿到监管进展，可能扭转市场情绪",
        evidence: [
          "NHTSA 自动驾驶框架审查还在进行中",
          "FSD V13 在测试中安全指标有改善",
        ],
      },
    ],
  },

  MSFT: {
    thesis:
      "微软很稳，风险低。云、企业软件、AI 三条线都在增长，最近没什么坏消息。30天风险趋势还在改善，按正常节奏关注就行。",
    what_changed_summary:
      "风险评分这周保持18没变。Azure 收入连续第二个季度在加速，没有负面信号，所有指标都在正常范围。",
    risks: [
      {
        statement: "FTC 在审查云服务的捆绑销售，可能带来一些监管麻烦",
        evidence: [
          "FTC 的云市场研究从2025年 Q4 就在进行",
          "欧盟的《数字市场法》合规审计计划2026年 Q2 做",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Copilot 在企业里的使用量正在快速上升",
        evidence: [
          "最新财报里 Copilot 收入环比涨了40%",
          "财富500强企业里有60%以上已经在用",
          "客户平均在6个月内把使用量扩大到3.2倍",
        ],
      },
      {
        statement: "Azure 的 AI 服务在加速拉动云收入",
        evidence: [
          "Azure 增速重新加速到同比33%（上季度29%）",
          "AI 服务占 Azure 收入的12%，一年前才6%",
        ],
      },
    ],
  },

  META: {
    thesis:
      "Meta 最近有点烦——欧盟刚开了一张12亿美元的罚单，隐私审查也还在继续。但核心广告业务依然很能赚钱，收入同比还在涨22%。现在就是监管不确定性压着股价，基本面本身没太大问题。",
    what_changed_summary:
      "风险评分一周从44升到52，主要就是欧盟那张12亿的罚单。风险趋势从稳定变成了上升。不过广告业务的基本面还是挺扎实的。",
    check_summary: "盯一下欧盟后续会不会有更多动作，以及产品端的好消息能不能对冲监管影响。",
    risks: [
      {
        statement: "欧盟的隐私罚款可能不止这一次",
        evidence: [
          "3月13日欧盟宣布罚款12亿美元",
          "上诉可能要拖12-18个月",
          "其他欧盟成员国可能跟着追加处罚",
          "风险评分7天内涨了8分",
        ],
      },
      {
        statement: "Reality Labs 持续亏钱，投资者可能越来越没耐心",
        evidence: [
          "最新一季 Reality Labs 运营亏损46亿美元",
          "这个月有2个分析师因为元宇宙烧钱问题下调了评级",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 让广告变得更精准，利润率在扩大",
        evidence: [
          "每用户广告收入同比涨了18%",
          "Advantage+ AI 广告占总广告支出的35%",
          "广告主续约率是5年来最高",
        ],
      },
    ],
  },

  GOOG: {
    thesis:
      "Google 整体风险很低，搜索业务的垄断优势还在，Cloud 和 AI 收入也在加速。唯一要留意的是 DOJ 反垄断案可能要求改变搜索默认分发的方式——但最快也要2027年以后才落地，现在还是推测阶段。",
    what_changed_summary:
      "风险评分稳定在25，没什么变化。Google Cloud 收入增速到了30%，DOJ 那边的听证会虽然还在进行但没有新的实质进展。",
    risks: [
      {
        statement: "DOJ 反垄断案可能要求改变搜索默认分发的方式",
        evidence: [
          "DOJ 救济阶段听证会从2026年 Q1 就在进行",
          "最坏情况可能失去每年约200亿美元的苹果默认搜索协议",
          "但最快也要2027年才会真正执行",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Google Cloud 和 Gemini AI 在快速增长",
        evidence: [
          "Google Cloud 最新季度收入同比涨30%",
          "Gemini API 企业客户调用量环比涨了5倍",
          "Cloud 利润连续3个季度为正",
        ],
      },
      {
        statement: "YouTube 广告和会员收入持续增长",
        evidence: [
          "YouTube 广告收入同比涨16%",
          "YouTube Premium/Music 全球订阅用户破1.2亿",
        ],
      },
    ],
  },

  AMD: {
    thesis:
      "AMD 现在处于中等风险。好的方面是 AI GPU 业务在增长，坏的方面是英伟达的竞争压力很大，MI300X 的市场份额增速比大家预期的慢。马上要财报了，是检验 AI 收入到底能不能兑现的关键时刻。",
    what_changed_summary:
      "风险评分从38升到42。MI300X 出货量在增长但没达到偏高的预期，英伟达 Blackwell 量产也在加压。10个交易日后就要发财报了。",
    check_summary: "财报前想想仓位大小——竞争格局还在变。",
    risks: [
      {
        statement: "英伟达新一代产品可能限制 AMD 抢市场的速度",
        evidence: [
          "英伟达 Blackwell 量产比预期快，跑分也更好",
          "AMD MI300X 目前占 AI 加速器市场约12%，低于15%的目标",
          "有两次大客户采购评审更倾向于英伟达下一代产品",
        ],
      },
      {
        statement: "市场预期拉太高了，不达标的风险在增加",
        evidence: [
          "财报大概10个交易日后发布",
          "过去60天市场对 AI 收入的预期上调了20%",
          "期权市场定价的财报后波动幅度是 ±9%",
        ],
      },
    ],
    catalysts: [
      {
        statement: "下一代 MI350X 如果表现好，可能改变竞争格局",
        evidence: [
          "MI350X 在2026年 Q2 向重点客户送样",
          "早期泄露的跑分显示比 MI300X 提升40%",
          "有3家二线云厂商的设计中标还在评审中",
        ],
      },
    ],
  },

  SMCI: {
    thesis:
      "超微电脑现在风险很高——年报没按时交、审计公司也换了，这些治理问题是主要的雷。虽然 AI 服务器卖得很好，收入增速超100%，但如果合规问题解决不了，可能面临退市或重新审计的风险。",
    what_changed_summary:
      "风险评分82，还在往上走。年报提交再次错过截止日，12个月内第二次换审计公司。做空的人越来越多（18%流通股），但收入靠 AI 服务器需求依然在高速增长。",
    check_summary: "这只股票的走向取决于治理问题能不能解决——盯紧年报提交状态和纳斯达克合规时间表。",
    risks: [
      {
        statement: "会计和治理问题严重到可能威胁上市地位",
        evidence: [
          "10-K 年报提交已经超过了延期截止日",
          "12个月内第二次换审计公司（安永→BDO）",
          "有多家媒体报道 DOJ 在初步调查",
          "纳斯达克已经发了合规通知，退市时间表启动了",
        ],
      },
      {
        statement: "做空的人越来越多，大机构在撤退",
        evidence: [
          "空头头寸占流通股18%，三个月前才8%",
          "3家大机构在最新持仓报告里减仓超过50%",
          "虽然收入还在涨，但股价已经从高点跌了40%",
        ],
      },
    ],
    catalysts: [
      {
        statement: "如果治理问题能解决，AI 服务器的需求能撑住收入",
        evidence: [
          "最新一季收入同比增长110%",
          "据说大客户的积压订单超过150亿美元",
        ],
      },
    ],
  },

  VOO: {
    thesis:
      "VOO 就是标普500指数基金，风险很低。唯一值得注意的是前10大持仓集中度在上升（占35%），不过这是市值加权指数的天然特点，不是新风险。适合当核心持仓。",
    what_changed_summary:
      "风险评分稳定在15。标普500过去30天涨了2.1%，波动率低。前10大持仓占35%的权重，偏高但在历史正常范围内。",
    risks: [
      {
        statement: "头部科技股太集中，如果一起跌会拖累整个指数",
        evidence: [
          "前10大持仓占指数权重35%",
          "Magnificent 7 大约占标普500市值的30%",
          "科技股如果集体被抛售，指数跌幅会超过正常水平",
        ],
      },
    ],
    catalysts: [
      {
        statement: "企业盈利在普遍增长，支撑指数继续走高",
        evidence: [
          "标普500最新季度盈利同比增长12%",
          "65%的成分股在200日均线上方——市场广度在改善",
          "远期市盈率21倍，略高于10年均值但有增长支撑",
        ],
      },
    ],
  },

  QQQ: {
    thesis:
      "QQQ 是纳斯达克100指数基金，弹性比 VOO 大但科技集中度也更高。表现跟 AI 和大型科技股的盈利直接挂钩。如果你看好 AI 投入周期，QQQ 的弹性更好；如果担心科技股回调，它受伤也会更重。",
    what_changed_summary:
      "风险评分22，稳定。过去30天纳斯达克100跑赢标普500大约3%，主要是 AI 相关持仓拉的。前10大持仓占52%——集中度比 VOO 高不少。",
    risks: [
      {
        statement: "科技股太集中，行业回调时会放大跌幅",
        evidence: [
          "前10大持仓占纳斯达克100权重52%",
          "科技行业占指数权重超过60%",
          "头部持仓之间的相关性挺高（0.72），容易一起动",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 投入周期对大部分头部持仓都是利好",
        evidence: [
          "前10大持仓里有7只直接受益于 AI 资本支出",
          "纳斯达克100盈利同比增长18%，跑赢标普500",
          "收入加速增长在支撑估值继续扩张",
        ],
      },
    ],
  },

  COST: {
    thesis:
      "好市多风险很低，属于典型的防御型持仓。会员续约率极高（93.4%），同店销售也在持续增长。唯一的问题是估值已经很贵了（52倍市盈率），如果增速放缓，股价可能比较敏感。",
    what_changed_summary:
      "风险评分12，没变。会员续约率93.4%接近历史最高，同店销售增长6.8%比预期高了80个基点。最近没有负面信号。",
    risks: [
      {
        statement: "估值已经很贵，增速稍微慢一点股价就可能承压",
        evidence: [
          "52倍远期市盈率，即使对好市多来说也是历史高位",
          "市场预期 EPS 增长8-10%，但这个估值下继续扩张的空间有限",
        ],
      },
    ],
    catalysts: [
      {
        statement: "会员费提价加上电商增长在扩大利润",
        evidence: [
          "2026年 Q1 会员费提价生效，7年来首次",
          "电商销售同比涨18%，单位经济在持续改善",
          "今年国际市场新开了25家门店",
        ],
      },
    ],
  },

  KO: {
    thesis:
      "可口可乐是经典的防御型持仓，风险很低。全球定价权强，品牌护城河深。目前最主要的担忧是美元太强影响了海外收入换算，但市场已经消化得差不多了。适合追求稳定和股息的投资者。",
    what_changed_summary:
      "风险评分14，稳定。有机收入增长11%超预期，主要靠新兴市场的提价能力。汇率影响把报告增长拉低到了3%，但符合公司自己的指引。",
    risks: [
      {
        statement: "美元持续走强，海外收入换算回来就缩水",
        evidence: [
          "强美元让报告收入增长减少了约8个百分点",
          "60%的收入来自美国以外",
          "外汇对冲只覆盖了未来12个月约一半的风险",
        ],
      },
    ],
    catalysts: [
      {
        statement: "定价权很强，新兴市场销量也在涨",
        evidence: [
          "有机收入增长11%，连续5个季度超过10%",
          "其中价格贡献9%，销量贡献2%",
          "印度和东南亚的销量是两位数增长",
        ],
      },
    ],
  },

  SOXL: {
    thesis:
      "SOXL 是3倍杠杆半导体 ETF，风险非常高。只适合短期押注半导体走势，不适合长期持有——因为每天复利重置会慢慢侵蚀你的本金。现在 AI 投入在加速对半导体有利，但高波动意味着亏起来也是3倍速。",
    what_changed_summary:
      "风险评分85，高位。过去30天涨了18%看着不错，但日波动率4.2%意味着杠杆衰减在持续侵蚀长期价值。跟踪误差在正常范围内。",
    check_summary: "想想你准备持有多久——波动越大，杠杆衰减越快。",
    risks: [
      {
        statement: "3倍杠杆每天重置，横盘或震荡市场里会持续亏钱",
        evidence: [
          "3倍杠杆意味着 SOX 指数单日跌11%，SOXL 就跌33%",
          "横盘市场里历史年化衰减8-15%",
          "持有超过1-2周，跟踪误差就会明显增加",
        ],
      },
      {
        statement: "如果半导体周期见顶，杠杆会放大回撤",
        evidence: [
          "SOX 指数接近历史高点，见顶信号不太明确",
          "存储芯片价格在18个月上涨后开始有走平的迹象",
          "SOX 如果回调20%，SOXL 大概会跌50-60%",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AI 投入继续加速的话，半导体还能涨",
        evidence: [
          "大型云厂商资本支出同比涨35%，没有减速迹象",
          "台积电产能利用率超95%，供不应求",
        ],
      },
    ],
  },

  ARM: {
    thesis:
      "Arm 处于中等风险的增长阶段。AI 边缘计算的需求让它的 IP 授权业务很受益，但80倍的市盈率意味着容错空间非常小。从低价版税向高价计算子系统授权的转型在推进，但还需要时间验证。",
    what_changed_summary:
      "风险评分45，稳定。好消息是 Armv9 在新芯片设计中的采纳率到了25%，单位版税在增长。但80倍市盈率意味着一旦指引不及预期，股价可能反应很大。",
    risks: [
      {
        statement: "估值太高，任何执行上的问题都会被放大",
        evidence: [
          "80倍远期市盈率，半导体同行里最高",
          "收入每年要涨25%以上才能撑住这个估值",
          "类似的 IP 授权公司一般只有30-40倍",
        ],
      },
      {
        statement: "中国的授权限制可能影响一部分收入",
        evidence: [
          "Arm 中国（独立实体）贡献了约20%的版税收入",
          "中美科技限制可能进一步限制高端 IP 的授权",
        ],
      },
    ],
    catalysts: [
      {
        statement: "Armv9 被越来越多芯片采用，单位版税在翻倍",
        evidence: [
          "Armv9 在新芯片设计中采纳率25%，上季度15%",
          "Armv9 的单位版税是 Armv8 的2倍",
          "数据中心 CPU 的市场份额通过 Neoverse 平台在增长",
        ],
      },
    ],
  },

  AMZN: {
    thesis:
      "亚马逊风险低，AWS 和零售是两个增长引擎。AWS 增速在重新加速（从13%低谷回到19%），零售的利润率也在创新高。最近没有什么重大的负面信号。",
    what_changed_summary:
      "风险评分20，稳定。AWS 收入同比增速回到19%。北美零售运营利润率6.2%是公司历史最高。自由现金流明显改善。",
    risks: [
      {
        statement: "FTC 反垄断案是个长期的不确定因素",
        evidence: [
          "FTC 诉亚马逊的反垄断案定在2026年 Q4 审理",
          "最坏情况可能要求拆分电商平台",
          "审理期间法律费用预计超过5亿美元",
        ],
      },
    ],
    catalysts: [
      {
        statement: "AWS 重新加速，AI 服务是增长亮点",
        evidence: [
          "AWS 收入同比增长19%，3个季度前还只有13%",
          "AI 服务（Bedrock、SageMaker）保持三位数增长",
          "AWS 积压订单破1600亿美元，历史最高",
        ],
      },
      {
        statement: "零售利润率大幅改善",
        evidence: [
          "北美零售运营利润率6.2%，两年前才1.5%",
          "区域化配送网络让单位成本降了15%",
          "90%的美国 Prime 会员能享受当日或次日达",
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
      "风险评分较高（≥70），或者最近7天和30天风险都在走高，或者股价出现了不正常的波动",
    suggested_action:
      "最近这只股票不太平，建议这几天多看几次。想想目前的风险你能不能接受。",
  },
  event_driven: {
    trigger_condition:
      "接下来7天有重要事件（比如财报），结果可能明显改变风险状况",
    suggested_action:
      "事件之前先看看当前风险水平。事件结果出来后，评分可能会有比较大的变化。",
  },
  weekend_gap: {
    trigger_condition:
      "周四/周五收盘前有未决事件，周一开盘可能出现跳空",
    suggested_action:
      "留意一下这个未决事件的进展。目前不用急着做什么，但周一开盘可能会跳空。",
  },
  normal: {
    trigger_condition:
      "目前没有异常信号，也没有即将到来的重大事件",
    suggested_action:
      "一切正常，按平时的节奏看就行，不用特别紧张。",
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
  GOOG:
    "平稳的一周。Google Cloud 收入增速加快。反垄断风险为长期性质，已充分反映在估值中。风险评分维持在22不变。",
  VOO:
    "平稳的一周。指数级别的分散化持续平滑个股波动。风险评分稳定在8。",
  QQQ:
    "平稳的一周。风险评分从20改善至15，科技财报季担忧缓解。",
  COST:
    "平稳的一周。会员续约率维持高位，防御性消费品特征无变化。风险评分稳定在12。",
  KO:
    "平稳的一周。股息贵族地位稳固，防御性行业特征无动摇。风险评分稳定在10。",
  SOXL:
    "波动较大的一周。半导体行业波动加剧推动评分从68升至75。杠杆衰减风险为结构性，非事件驱动。",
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
    const delta = parseInt(scoreChange[1]);
    const from = scoreChange[3];
    const to = scoreChange[4];
    if (delta > 0) {
      return `风险评分从 ${from} 升到 ${to}（+${delta}）`;
    } else if (delta < 0) {
      return `风险评分从 ${from} 降到 ${to}（${delta}）`;
    }
    return `风险评分保持在 ${to}`;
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
  // Full-sentence translations for common combinations
  const fullMatch: Record<string, string> = {
    "Risk level is high; risk trend is rising; elevated monitoring protocol active.":
      "风险处在高位且还在走高，系统已提高关注度。",
    "Risk level is high; elevated monitoring protocol active.":
      "风险处在高位，系统已提高关注度。",
    "Risk level is high; risk trend is rising.":
      "风险处在高位，而且最近还在往上走。",
    "Risk level is high.":
      "风险处在高位。",
    "risk trend is rising; elevated monitoring protocol active.":
      "风险趋势在走高，系统已提高关注度。",
    "Change detected during routine monitoring.":
      "日常监控中发现了一些变化。",
  };
  if (fullMatch[text]) return fullMatch[text];

  // Pattern-based fallback for dynamic content (event labels etc.)
  let result = text;
  result = result.replace(/Risk level is high/g, "风险处在高位");
  result = result.replace(/risk trend is rising/g, "风险趋势在走高");
  result = result.replace(/elevated monitoring protocol active/g, "系统已提高关注度");
  result = result.replace(/Change detected during routine monitoring/g, "日常监控发现了一些变化");
  result = result.replace(/Risk trend is rising/g, "风险趋势在走高");
  result = result.replace(/upcoming earnings could shift risk profile/g, "即将到来的财报可能改变风险状况");
  result = result.replace(/upcoming event could shift risk profile/g, "即将到来的事件可能改变风险状况");
  result = result.replace(/(\w[\w ]*?) is imminent/g, (_, label) => `${label} 马上就要来了`);
  result = result.replace(/(\w[\w ]*?) approaching/g, (_, label) => `${label} 快到了`);
  // Clean up semicolons to Chinese punctuation
  result = result.replace(/;\s*/g, "，");
  result = result.replace(/\.\s*$/, "。");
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

/** Translate stress panel why_now text into readable two-line prose */
export function translateWhyNow(text: string): string {
  const parts = text.replace(/\.$/, "").split(". ").map((s) => s.trim()).filter(Boolean);

  const conclusions: string[] = [];
  const evidence: string[] = [];

  for (const part of parts) {
    if (/7D risk trend rising/.test(part)) {
      conclusions.push("最近 7 天风险持续上升");
    } else if (/abnormal move flag active/.test(part)) {
      conclusions.push("异常波动");
    } else if (/vol shift \+(\d+)%/.test(part)) {
      const pct = part.match(/vol shift \+(\d+)%/)?.[1] ?? "";
      evidence.push(`波动增幅 +${pct}%`);
    } else if (/(\d+) high-importance bearish event/.test(part)) {
      const count = part.match(/(\d+) high-importance/)?.[1] ?? "";
      evidence.push(`${count} 条重要负面事件`);
    } else if (/earnings upcoming/.test(part)) {
      conclusions.push("财报临近");
    } else if (/pending event exposure/.test(part)) {
      conclusions.push("待决事件风险");
    } else if (/overnight gap sensitivity/.test(part)) {
      // fold into "异常波动" context, skip standalone
    }
  }

  // Special case: earnings + vol → single natural sentence
  if (conclusions.length === 1 && conclusions[0] === "财报临近" && evidence.length > 0) {
    return `财报临近，波动有所放大，建议近期留意。`;
  }

  // General: conclusion sentence + evidence sentence
  const hasAbnormal = conclusions.includes("异常波动");
  const hasNegative = evidence.some((e) => /负面事件/.test(e));

  if (conclusions.includes("最近 7 天风险持续上升") && (hasAbnormal || hasNegative)) {
    const drivers = [hasAbnormal && "异常波动", hasNegative && "负面事件"].filter(Boolean).join("和");
    const line1 = `最近 7 天风险持续上升，主要受${drivers}影响。`;
    const line2 = evidence.length > 0 ? evidence.join("，并出现 ").replace(/^/, "").concat("。") : "";
    return line2 ? `${line1}\n${line2}` : line1;
  }

  // Fallback
  const main = conclusions.length > 0 ? conclusions.join("，") : "近期变化较大";
  if (evidence.length > 0) {
    return `${main}，建议留意。\n${evidence.join("，")}。`;
  }
  return `${main}，建议留意。`;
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
  result = result.replace(/7-day score flat at (\d+)/g, "这周评分稳在 $1");
  // "7-day score +/-X to Y (from Z)"
  result = result.replace(/7-day score ([+-])(\d+) to (\d+) \(from (\d+)\)/g, (_m, sign, delta, to, from) => {
    return sign === "+" ? `这周评分从 ${from} 升到 ${to}（+${delta}）` : `这周评分从 ${from} 降到 ${to}（-${delta}）`;
  });
  // "Current score X"
  result = result.replace(/Current score (\d+)/g, "当前评分 $1");
  // "30-day trend improving"
  result = result.replace(/30-day trend improving/g, "一个月趋势在改善");
  // "30-day trend worsening"
  result = result.replace(/30-day trend worsening/g, "一个月趋势在恶化");
  // "30-day trend stable"
  result = result.replace(/30-day trend stable/g, "一个月趋势稳定");
  return result;
}

// ── Protocol label translations ──────────────────────────────

export const protocolLabelZh: Record<string, string> = {
  "Elevated Risk Monitoring": "需要多看几眼",
  "Event-Driven Watch": "有事件要来了",
  "Weekend Gap Caution": "留意周末风险",
  "Normal Monitoring": "一切正常",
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
