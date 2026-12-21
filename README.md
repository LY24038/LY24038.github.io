# 刘岩 · 产品经理求职主页

静态站点，无构建步骤、无第三方运行时依赖。部署到 GitHub Pages 的 `LY24038.github.io` 仓库。

换设备继续工作前，先读 `CONTEXT.md`，它是本项目的跨设备交接记录。

## 结构

```
CONTEXT.md                     跨设备交接：今日对话纪要、决策、待办与常见坑
index.html                     首页：关于我 + 经历 + 协作方法 + 五个案例入口
cases/cultural-tourism-agent.html 案例 05：文旅智能体 IP 与功能设计（校园项目）
cases/tianxi-ai-notes.html     案例 04：天禧智能体 AI 笔记 · AI 妙记（核心功能从 0 到 1 与场景创新）
cases/teleop-docs.html         案例 01：遥操作产品文档架构调整
cases/crowdsourcing-ui.html    案例 02：遥操作数据管理众包平台功能重构与体验设计
cases/data-product.html        案例 03：数采数据产品质量体系（竞品对标与验收口径）
assets/css/style.css           样式（含明暗主题，引用 ?v=8 防缓存）
assets/js/main.js              交互：主题、导航、前后切换、令牌复制、状态机与权限矩阵演示
assets/favicon.png             站点与页头品牌图形（PNG）
favicon.ico                    站点图标（ICO，兼容旧浏览器）
```

## 本地预览

```bash
serve . -l 3000
```

然后打开 `http://localhost:3000`。也可以直接双击 `index.html` 查看，但部分浏览器会限制本地文件间的相对路径行为。

## 内容维护约定

- 所有展示内容均已脱敏，源文件来自本机其他项目，不直接引用其路径。
- 案例页统一按五段式：背景 → 边界 → 执行 → 验收 → 结果。
- 新增案例时复用 `cases/` 下的结构与 `assets/css/style.css` 中的组件类。
- 不公开手机号、内部域名、部署路径、密钥、演示账号或未定稿内容；公开邮箱仅限 `ly3214746061@163.com`。

## 部署

推送到 `LY24038.github.io` 仓库的 `main` 分支后，在仓库 Settings → Pages 中选择 “Deploy from a branch”，来源为 `main` / `/ (root)`。
