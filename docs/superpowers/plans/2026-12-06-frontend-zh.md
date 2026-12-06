# 前端核心页面中文化 实现计划

> **给执行者：** 按任务逐条执行。步骤用 `- [ ]` 勾选跟踪。本任务是纯文案翻译，无单元测试环节，验证方式是构建/类型检查 + 人工抽查页面。

**目标：** 将前端「核心页面」的用户可见文案从英文翻译为中文（全中文，不做语言切换）。

**架构：** 直接替换各组件里硬编码的英文 UI 文案为中文；不引入 i18n 框架、不加语言切换、不改动代码标识符/变量名/测试断言/日志。保持组件结构与逻辑完全不变。

**技术栈：** Next.js 16（App Router）+ React 19 + Mantine 8，TypeScript。

**规格：** 与用户在会话中确认——「全中文（推荐）」「核心页面优先（推荐）」。

## 全局约束

- 只翻译**用户可见文案**：按钮、链接、菜单项、标签、标题、提示（tooltip）、占位符（placeholder）、空状态、错误/成功消息、确认弹窗文案、表单 label。
- **不翻译**：代码标识符、变量/常量名、导入路径、测试断言、`console.log`/日志、注释（可保留英文）、API 字段名、路由路径。
- 不改动组件结构、props、类型；不改测试文件。
- 翻译后 `npm run build`（或 `npm run lint`）必须通过，无 JSX 语法破坏。

## 术语对照表（翻译约定，全局统一）

| 英文 | 中文 | 备注 |
|------|------|------|
| dataset | 数据集 | |
| brain | brain（保留英文，不翻译） | 用户要求暂不翻译 |
| document | 文档 | |
| file | 文件 | |
| chunk | 分块 | |
| embedding | 向量嵌入 | |
| graph | 知识图谱 | 上下文为图结构时可用「图谱」 |
| node | 节点 | |
| edge | 边 | |
| search | 搜索 | |
| query | 查询 | |
| recall | 召回 | cognee 产品动词 |
| remember | 记忆 | cognee 产品动词（如「记忆这段文本」） |
| forget | 遗忘 | 删除数据时用「删除」更自然，按语境 |
| session | 会话 | |
| ingestion | 摄取 | 入库场景可译「入库」 |
| cognify | 认知化 | 保留英文亦可，按语境 |
| workspace | 工作区 | |
| tenant | 租户 | |
| permission | 权限 | |
| role | 角色 | |
| API key | API 密钥 | |
| API / LLM / MCP / ID / URL / JSON / CSV / PDF / Markdown / OAuth / SQL | 保留英文 | 专有缩写不译 |
| upload | 上传 | |
| download | 下载 | |
| share | 共享 | |
| delete | 删除 | |
| cancel | 取消 | |
| save | 保存 | |
| create | 创建 | |
| edit | 编辑 | |
| loading | 加载中 | |
| sign in / log in | 登录 | |
| sign out | 退出登录 | |
| sign up | 注册 | |

> 日期/时间格式保持现有 `toLocaleString("en-US", …)` 不变（改为中文日期需额外改动，不在本期范围）。

## 任务分解

### 任务 1：共享布局与导航

**文件：**
- `cognee-frontend/src/ui/layout/TopBar.tsx`
- `cognee-frontend/src/ui/layout/ProfileMenu.tsx`
- `cognee-frontend/src/ui/layout/HelpMenu.tsx`
- `cognee-frontend/src/ui/layout/NameWorkspaceModal.tsx`
- `cognee-frontend/src/ui/layout/FeedbackModal.tsx`
- `cognee-frontend/src/ui/layout/WorkspaceBadge.tsx`
- `cognee-frontend/src/ui/layout/ProvisioningBanner.tsx`
- `cognee-frontend/src/ui/layout/Navbar/CustomAppShellNavbar.tsx`
- `cognee-frontend/src/ui/layout/Navbar/NavbarFooter.tsx`
- `cognee-frontend/src/ui/layout/Navbar/NavbarSectionLabel.tsx`
- `cognee-frontend/src/ui/layout/Navbar/NavbarNavItem.tsx`

- [ ] **Step 1：** 逐个 Read 上述文件，找出所有用户可见文案
- [ ] **Step 2：** 用 Edit 将文案按术语对照表替换为中文（保持 JSX 结构、props 不变）
- [ ] **Step 3：** 验证 `npm run lint` 通过
- [ ] **Step 4：** 提交 `git add -A && git commit -m "feat(frontend): 导航与布局文案中文化"`

### 任务 2：认证页面

**文件：**
- `cognee-frontend/src/app/(auth)/local-login/page.tsx`
- `cognee-frontend/src/app/(auth)/local-login/partials/LocalSignInForm.tsx`
- `cognee-frontend/src/app/(auth)/email-verified/EmailVerifiedPage.tsx`
- `cognee-frontend/src/app/(auth)/local-signout/page.tsx`
- `cognee-frontend/src/app/(auth)/layout.tsx`

- [ ] **Step 1：** Read 并翻译上述文件用户可见文案
- [ ] **Step 2：** 验证 `npm run lint` 通过
- [ ] **Step 3：** 提交 `git commit -m "feat(frontend): 认证页面文案中文化"`

### 任务 3：搜索问答页面

**文件：**
- `cognee-frontend/src/app/(app)/search/SearchPage.tsx`
- `cognee-frontend/src/app/(app)/search/partials/SearchTypeSelector.tsx`
- `cognee-frontend/src/app/(app)/search/partials/CodeSearchHint.tsx`
- `cognee-frontend/src/app/(app)/search/partials/HistorySkeleton.tsx`
- `cognee-frontend/src/app/(app)/search/partials/MarkdownContent.tsx`

- [ ] **Step 1：** Read 并翻译上述文件用户可见文案
- [ ] **Step 2：** 验证 `npm run lint` 通过
- [ ] **Step 3：** 提交 `git commit -m "feat(frontend): 搜索问答页面文案中文化"`

### 任务 4：会话页面

**文件：**
- `cognee-frontend/src/app/(app)/sessions/page.tsx`
- `cognee-frontend/src/app/(app)/sessions/partials/ImproveCard.tsx`
- `cognee-frontend/src/app/(app)/sessions/partials/SelfImprovementCard.tsx`

- [ ] **Step 1：** Read 并翻译上述文件用户可见文案
- [ ] **Step 2：** 验证 `npm run lint` 通过
- [ ] **Step 3：** 提交 `git commit -m "feat(frontend): 会话页面文案中文化"`

### 任务 5：知识图谱可视化

**文件：**
- `cognee-frontend/src/app/(graph)/GraphControls.tsx`
- `cognee-frontend/src/app/(graph)/GraphLegend.tsx`
- `cognee-frontend/src/app/(graph)/ActivityLog.tsx`
- `cognee-frontend/src/app/(graph)/GraphVisualization.tsx`

- [ ] **Step 1：** Read 并翻译上述文件用户可见文案
- [ ] **Step 2：** 验证 `npm run lint` 通过
- [ ] **Step 3：** 提交 `git commit -m "feat(frontend): 知识图谱页面文案中文化"`

### 任务 6：数据集（最大，分两批）

**第一批（列表/创建/上传）：**
- `cognee-frontend/src/app/(app)/datasets/DatasetsPage.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/BrainList.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/CreateBrainModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/DatasetListFilters.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/DocumentList.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/DocumentsPanel.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/PasteTextModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/UploadProgressBar.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/ProcessingBadge.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/ProcessingSummary.tsx`

**第二批（详情/共享/自定义）：**
- `cognee-frontend/src/app/(app)/datasets/[id]/DatasetDetailPage.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/FilesTable.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/CreateModelModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/CreatePromptModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/PromptEditorModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/UploadOntologyModal.tsx`
- `cognee-frontend/src/app/(app)/datasets/[id]/partials/MemoryCustomizationBar.tsx`
- `cognee-frontend/src/app/(app)/datasets/partials/ShareAccessModal.tsx`

- [ ] **Step 1：** Read 并翻译第一批文件
- [ ] **Step 2：** Read 并翻译第二批文件
- [ ] **Step 3：** 验证 `npm run lint` 通过
- [ ] **Step 4：** 提交 `git commit -m "feat(frontend): 数据集页面文案中文化"`

### 任务 7：共享 UI 元素（高频用到的）

**文件（仅被核心页面引用的高频元素）：**
- `cognee-frontend/src/ui/elements/DeleteConfirmModal.tsx`
- `cognee-frontend/src/ui/elements/ShareDatasetModal.tsx`
- `cognee-frontend/src/ui/elements/PasswordInput.tsx`
- `cognee-frontend/src/ui/elements/NameFields.tsx`
- `cognee-frontend/src/ui/elements/AccessLevelSelect.tsx`
- `cognee-frontend/src/ui/elements/ModalShell.tsx`
- `cognee-frontend/src/ui/elements/InsufficientCreditsModal.tsx`
- `cognee-frontend/src/ui/elements/InsufficientCreditsNotice.tsx`
- `cognee-frontend/src/ui/elements/LowBalanceWarningModal.tsx`
- `cognee-frontend/src/ui/elements/CopyApiKeyButton.tsx`
- `cognee-frontend/src/ui/elements/CreateApiKeyButton.tsx`

- [ ] **Step 1：** Read 并翻译上述文件用户可见文案
- [ ] **Step 2：** 验证 `npm run lint` 通过
- [ ] **Step 3：** 提交 `git commit -m "feat(frontend): 共享 UI 元素文案中文化"`

## 最终验证

- [ ] `npm run lint` 全量通过
- [ ] `npm run build` 通过（无类型/JSX 错误）
- [ ] 抽查：登录页、数据集列表、搜索页、图谱页文案均为中文且无英文残留（专有缩写除外）

## 范围外（本期不做）

- 语言切换 / i18n 框架
- 中英日期/数字本地化格式
- `src/modules/` 下非核心页面的低频模块（agents、billing、analytics、integrations、ontologies、skills、users 等）
- 测试文件、README、文档
