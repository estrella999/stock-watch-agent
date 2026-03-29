# Stock Watch Agent — 待办清单

## 必须做（Must-do）

### 产品闭环

| 优先级 | 任务 | 涉及文件 | 说明 |
|--------|------|----------|------|
| P0 | 对比页添加闭环 CTA | `src/app/compare/page.tsx` | 对比完没有下一步——"去设置提醒"或"加入关注列表" |
| P0 | 关注列表页添加"创建监控任务"入口 | `src/app/watchlist/page.tsx` | 当前用户必须先跳到 /missions 才能建任务 |
| P1 | Onboarding 完成后 Pipeline 超时兜底 | `src/components/onboarding/OnboardingDialog.tsx` | Pipeline 跑得慢时收件箱是空的，用户会困惑 |
| P1 | StockDetailClient 添加"加入组合"操作的 toast 反馈 | `src/components/stock/StockDetailClient.tsx` | onAddPortfolio 执行后没有任何视觉反馈 |

### 数据层

| 优先级 | 任务 | 涉及文件 | 说明 |
|--------|------|----------|------|
| P1 | 提醒规则持久化 | `src/services/alertService.ts` | 当前 alertRules 和 triggeredAlerts 全是 mock，无存储层 |
| P2 | 投资偏好实际影响 Pipeline 逻辑 | `src/app/settings/page.tsx` → `src/pipeline/` | 用户设了偏好但系统没有用它来调整评分或优先级 |

### 部署 & 运行

| 优先级 | 任务 | 涉及文件 | 说明 |
|--------|------|----------|------|
| P1 | Vercel serverless 写 db.json 失败的替代方案 | `src/lib/db.ts` | 暂缓/已知悉 操作在 Vercel 上静默失败，当前只有 toast 提示 |
| P2 | Pipeline 异步执行 | `src/app/api/missions/[id]/run/route.ts` | 当前是同步的，大量股票时会超时 |

## 可以做（Nice-to-have）

### 体验优化

| 任务 | 涉及文件 | 说明 |
|------|----------|------|
| 全局 loading.tsx 骨架屏 | `src/app/loading.tsx`（新建） | 当前无 app 级加载骨架 |
| 投资组合空状态设计 | `src/app/portfolio/page.tsx` | 当前直接展示 mock holdings，没有引导用户添加持仓 |
| 关注列表空状态设计 | `src/app/watchlist/page.tsx` | 同上，应引导用户从首页或搜索添加 |
| Settings/Alerts 页面实现 | `src/app/settings/alerts/page.tsx` | 当前是 redirect 空壳（return null） |
| 移动端底部导航优化 | `src/components/layout/BottomTabBar.tsx` | 考虑添加第 5 个 tab 或调整布局 |

### 数据真实性

| 任务 | 涉及文件 | 说明 |
|------|----------|------|
| 接入真实行情 API | `src/services/marketDataService.ts` | 当前 Alpha Vantage 集成有框架但依赖 API Key 配置 |
| 新闻数据接入 | `src/services/newsService.ts` | 当前全部返回 mock 新闻 |
| 研究简报英文版质量优化 | `src/data/mockResearchBriefs.ts` | 当前 mock 简报只有英文，中文靠 contentZh.ts 翻译覆盖 |

### 文档 & 作品集

| 任务 | 涉及文件 | 说明 |
|------|----------|------|
| 报告网页 translations.ts 构建错误修复 | 报告项目 `src/translations.ts` 第 68 行 | 中文引号「」导致 esbuild 解析失败 |
| 报告网页 FAQ 换行渲染 | 报告项目 `src/App.tsx` | `\n\n` 在 `<p>` 标签中不会换行，需要 `whitespace-pre-line` 或拆分元素 |
| 报告网页英文版本同步 | 报告项目 `src/translations.ts` | 英文内容未更新到最新结构 |
