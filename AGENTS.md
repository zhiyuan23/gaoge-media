# AI 协作规范

本文件用于约束 AI 在当前仓库中的协作方式。

当前仓库 `gaoge-news` 是独立媒体产品线的新 monorepo，目标不是承载官网附属栏目，而是承载完整的媒体平台能力，包括读者站点、内容管理后台和内容服务。

## 当前阶段

- 当前仓库处于 bootstrap 启动阶段
- 已确认仓库定位为独立产品线，不继续并入 `gaoge` 主仓库
- 已确认产品结构为 `site + cms`
- 已确认前端统一采用 React 生态
- 已确认 `site` 与 `cms` 采用 `Next.js`
- 已确认 `cms` 使用 Payload Admin 与 Payload 内容 API 承载首阶段内容管理和内容服务
- 已确认 UI 基础层优先采用 `shadcn/ui + Tailwind CSS v4`
- 当前文档侧已存在首轮命名、架构与 bootstrap 计划，后续实现应优先服从这些结论

后续若显著调整仓库结构、应用职责、共享层边界或校验流程，必须同步更新本文件，避免 AI 按过期约束继续实现。

## 核心原则

1. 先理解，再修改
   在动代码前先确认当前阶段、目标目录职责、已有计划和真实文件，不凭空补全中后期架构。

2. 优先完成可运行骨架
   当前阶段优先把 monorepo、应用骨架、共享契约、基础校验跑通，不提前实现超出阶段目标的复杂 CMS 工作流。

3. 只做必要改动
   每次改动都应直接服务当前任务，不顺手改产品定位、目录命名、技术栈或无关结构。

4. 结果可验证
   完成修改后优先运行仓库已有测试、类型检查、构建或 lint 命令，不只凭主观判断说明“应该可以”。

## 目录职责

### `apps/`

放可独立运行、构建、部署的应用。

当前规划中的应用包括：

- `apps/site`
- `apps/cms`

规则：

- 应用之间不能互相直接依赖
- `site` 只能依赖 `packages/*` 与 `apps/cms` 暴露的公开 HTTP 接口，不能直接引用 `cms` 内部实现
- `cms` 内部可以使用 Payload Local API、集合配置、hooks 和访问控制，但这些实现不能被 `site` 直接导入
- 应用内部私有实现不要反向沉淀到共享包，除非已经形成稳定复用能力

### `packages/`

放共享能力，不放半个应用。

当前规划中的共享层包括：

- `packages/shared/*`
- `packages/sdk/*`
- `packages/ui/*`

规则：

- `packages/*` 不能依赖 `apps/*`
- `packages/shared/*` 保持运行时无关，优先沉淀内容领域类型、schema、枚举、常量
- `packages/sdk/*` 负责 API client 与请求封装，不夹带页面逻辑
- `packages/ui/*` 只放稳定的 React UI 基础能力，不放 `site` 或 `cms` 的业务页面

### `docs/`

放架构说明、规范和阶段性计划。

当前文档职责约定：

- `AGENTS.md` 只放仓库级 AI 协作规则、目录职责、依赖方向和必须优先遵守的全局约束
- `docs/superpowers/specs/*` 放已确认的产品命名、架构和设计结论
- `docs/superpowers/plans/*` 放可执行的实现计划
- 后续若出现稳定复用的实现规范，再逐步补充 `docs/conventions/*`

当规则只在某个应用或某类页面内成立时，不要持续堆进 `AGENTS.md`，应补充到对应文档，再由 `AGENTS.md` 做索引。

## 依赖方向

遵循单向依赖：

```text
apps -> sdk/ui/shared
sdk/ui -> shared
shared -> 无应用依赖
```

补充说明：

- `apps/site` 通过 HTTP / SDK 访问 `apps/cms` 暴露的 Payload public / preview API
- `apps/cms` 可以依赖 `packages/shared/*`，但不能依赖 `site` 或 `packages/ui/*` 来实现核心 Payload 集合
- `packages/ui/*` 可服务读者站点和少量 Payload 自定义组件，但不用于重写 Payload Admin

禁止行为：

- `packages/*` 依赖 `apps/*`
- `apps/site` 横向依赖 `apps/cms`
- `apps/cms` 横向依赖 `apps/site`
- 在 `packages/shared/*` 中写 React、Next.js、Payload、数据库或 Node 请求处理耦合代码

## 命名约定

- 应用目录名表达产品角色，不表达技术名
- 工作区包统一使用 `@gaoge-news/*`
- 应用内部使用 `@/`
- 跨包引用统一使用工作区包名，不直接引用其他包内部路径
- 按业务领域组织接口代码，优先采用 `领域/资源` 两级目录
- 资源代码目录、模块目录、类名优先使用单数，例如 `article`、`ArticleService`
- HTTP REST 路由保持资源集合语义，优先使用复数，例如 `/api/articles`

## 技术栈约束

当前默认方向：

- `apps/site`：`Next.js + React`
- `apps/cms`：`Next.js + Payload`
- `packages/ui`：`shadcn/ui` 风格基础层
- 样式体系：`Tailwind CSS v4`
- 类型与校验：`TypeScript + zod`

规则：

- 不要为了与旧仓库统一而把 `site` 或 `cms` 改回 Vue
- 不要在首阶段重新引入独立 API 服务
- 不要在未明确决策前引入第二套主要 UI 组件体系与 `shadcn/ui` 并行扩散
- 不要在 bootstrap 阶段过早抽象多主题、多租户、多品牌架构

## 代码风格

当前仓库默认规则：

- `Prettier` 负责格式化
- `ESLint` 负责代码质量和可自动修复规则
- 前端遵循 React / Next.js 既有文件组织方式
- 默认风格：
  - 无分号
  - 单引号
  - 最多一个空行
  - `import` 排序

AI 修改代码时应遵循现有配置，不要手写另一套格式风格。

## 实现边界

在 bootstrap 阶段，优先实现这些能力：

- monorepo 根工具链
- `site / cms` 最小可运行骨架
- Payload Admin、Payload collections、公开内容 API 和预览 API 骨架
- `shared / sdk / ui` 最小共享骨架
- 基础测试、类型检查、构建和 CI

当前阶段不要提前做这些事情，除非用户明确要求：

- 完整 CMS 工作流
- 复杂 RBAC 体系
- 大而全的内容模型
- 搜索引擎、推荐系统、评论系统、消息系统
- 与主仓库的深度双向耦合

## 常用命令

在 bootstrap 完成后，默认维护这些根命令：

- `pnpm dev`
- `pnpm build`
- `pnpm test`
- `pnpm lint`
- `pnpm lint:fix`
- `pnpm typecheck`
- `pnpm clean`

如后续新增按应用拆分的命令，应同步更新本文件。

## 提交约定

- 提交前应确保当前修改能通过必要校验
- 提交信息遵循 conventional commits
- 在 bootstrap 阶段优先保持小步提交，避免把根工具链、共享包、应用骨架和 CI 混成一次超大提交

## AI 修改限制

1. 不要删除用户未要求删除的文件
2. 不要改动无关目录来“顺手统一”
3. 不要把临时假设写死成长期架构
4. 不要在 bootstrap 阶段伪造完整媒体业务结构
5. 不要把 `site` 与 `cms` 的职责混写在同一应用里
6. 不要让 `site` 直接连接 PostgreSQL 或导入 Payload 配置

## 文档更新规则

以下情况发生时，必须同步更新 `AGENTS.md`：

- 新增或移除真实应用
- 共享层目录职责变化
- 命名规则变化
- 技术栈主方向变化
- 提交、校验、格式化流程变化
- AI 协作流程变化

以下情况发生时，应优先更新对应的 spec / plan / conventions 文档，而不是只改代码：

- CMS 信息架构变化
- `site` 路由与 SEO 策略变化
- 共享 UI 组件使用边界变化
- 内容模型与发布状态规则变化
