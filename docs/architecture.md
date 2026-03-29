# Stock Watch Agent — 系统架构文档

## 项目定位

帮普通美股投资者盯盘的 AI 助手。用户告诉系统关注哪些股票和风险偏好，系统在后台持续监控，有值得注意的变化时用人话告诉用户，没事时不打扰。

- 不是交易工具（不能买卖）
- 不是聊天机器人（不是问答式）
- 是一个安静的后台监控系统，主动推送 + 任务管理

## 技术栈

- 前端：Next.js 14 + React + TypeScript + Tailwind CSS
- 后端：Next.js API Routes（serverless）
- 数据存储：JSON 文件（data/db.json），demo 级别，单进程
- AI：Claude API / GPT-4o（研究简报生成），其余为规则计算
- 部署：Vercel（海外）+ Render（国内）
- 开发方式：全程 Claude Code vibe coding
- i18n：自建翻译系统（zh/en），默认中文

## 页面结构与关系

```
首页 (/)
├── 今日重点（最多 3 张卡片，从收件箱筛选）
├── 收件箱概览（"你还有 N 条提醒"）
├── 市场概览（4 只示例股票行情卡）
└── 最近浏览

收件箱 (/inbox)
├── 筛选：待处理 / 已暂缓 / 已知悉
├── 任务卡片：注意力标签 + 一句话原因 + 简报摘要
├── 低风险折叠到"其他提醒"
└── 每条标注来源监控任务

监控任务 (/missions)
├── 3 个预置主题任务（高波动/核心持仓/防守型）
├── 创建表单（选股 + 触发条件 + 频率）
├── 6 步运行进度条
├── 暂停 / 删除 / 查看最近提醒
└── 运行完成 → toast + 跳转收件箱链接

股票详情 (/stock/[ticker])
├── 返回按钮（来源感知）
├── TaskContextBanner（来自收件箱时显示）
├── StockHeaderCard（代码/价格/涨跌/操作按钮）
├── TldrCard（一句话结论 + 行动建议 + 评分）
├── 来源 CTA（返回收件箱 or 设置提醒）
├── Accordion "概览与风险"（默认展开）
│   ├── ScoreContextBlock
│   ├── RiskModule（评分条 + 因子权重）
│   ├── RiskTrendModule（趋势图 + 解读）
│   └── RiskProtocolCard（监控规则 + 建议）
├── Accordion "研究与观点"（折叠，带内容计数）
│   ├── ResearchBriefCard
│   ├── WhatChangedCard
│   ├── TimeSensitiveSignals
│   └── PrioritizedNewsList
└── Accordion "自动分析过程"（折叠）
    └── AgentStatusPanel

投资组合 (/portfolio)
├── 一句话组合总结
├── MarketStressPanel（仅有高风险持仓时显示）
├── PortfolioRiskPanel（3 个指标卡：总数/警惕/均分）
├── Holdings Table（去重，排除已在 StressPanel 的）
├── Accordion "高级分析"（折叠）
│   ├── 风险分布条
│   ├── 行业汇总表
│   └── 持仓偏离计划
└── 底部 CTA（去收件箱 / 创建监控）

关注列表 (/watchlist)
├── 筛选 + 排序
└── 表格（代码/行业/价格/涨跌/风险/趋势/新闻）

对比 (/compare)
├── 搜索 + 快速添加
├── 对比表（14 个指标，每个带 tooltip 决策引导）
└── 新增：市值 / 市盈率 P/E / 每股收益 EPS

设置 (/settings)
├── Tab: 提醒规则
├── Tab: 投资计划（核心 2 项 + 高级折叠）
└── Tab: 系统质量（展示）+ 关于演示模式
```

## 主路径

```
Onboarding（选股 + 偏好）
  → 自动创建监控任务并运行
    → 结果进入收件箱
      → 最重要的几条出现在首页"今日重点"
        → 点进去看详情（TldrCard 一句话结论）
          → 处理掉（"先放一放"）或设置提醒
            → 回来处理下一条
```

## Agent Pipeline（6 步）

```
① 行情专员（规则）→ 拿最新价格/涨跌/波动率
② 风险分析师（规则）→ 加权公式算风险评分，和上次对比
③ 研究员（LLM）→ 综合新闻+价格+事件写研究简报
④ 主编（规则）→ 根据风险/趋势/事件定优先级
⑤ 质检员（规则）→ 检查事实矛盾 + 拦截不当措辞
⑥ 档案员（规则）→ 去重（已有未处理的不重复生成）→ 写入收件箱
```

### Pipeline 输入/输出

- 输入：ticker（股票代码）+ mission scope（监控策略范围）
- 中间产物：canonical data package（标准化数据包，所有后续步骤共用）
- 输出：InboxTaskRow（写入 db.json 的 inbox_tasks 集合）
  - 主要字段：ticker, priority, risk_score, risk_level, risk_trend_7d, what_changed, why_it_matters, brief_thesis, data_source, audit_status

## 数据层

- `data/db.json`：missions, pipeline_runs, inbox_tasks, data_snapshots
- `src/data/mock.ts`：15 只股票的完整 mock 数据（quotes, news, risk, research, sparklines, events, protocols, whatChanged, signals, prioritizedNews）
- `src/data/mockResearchBriefs.ts`：15 只股票的研究简报
- `src/i18n/contentZh.ts`：所有中文内容翻译（研究/新闻/信号/协议）

## 设计系统

- 颜色：Light mode 默认（象牙暖白 #F8F6F1），支持 Dark mode 切换
- 字体：Cabinet Grotesk（标题）+ Satoshi（正文）
- 主色：蓝绿 #0D7377
- 风险色：赤陶 #B85C3A（高）/ 琥珀 #C27B2A（中）/ 森林绿 #3D8B5E（低）
- 风险标签：警惕 / 留意 / 平稳（不用"高/中/低风险"）
- 风险评分分段：0-30 平稳 / 31-69 留意 / 70-100 重点关注
