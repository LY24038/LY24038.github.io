# CONTEXT.md · 跨设备继续工作交接

> 这份文件是求职网站项目的可携带记忆。换电脑后，先让 AI 助手读 `CONTEXT.md` 和 `README.md`，再继续修改。
>
> 线上地址：<https://ly24038.github.io/>  
> GitHub 仓库：<https://github.com/LY24038/LY24038.github.io>  
> 真实同步源是 **GitHub 仓库**，ima 适合做知识库检索，不是双向文件同步。

## 1. 当前状态

- 静态站点，无构建步骤、无第三方运行时依赖。
- 人物：刘岩；求职意向产品经理；定位 **产品经理 · AI / 数据平台**。
- 公开联系方式：邮箱 `ly3214746061@163.com` 和 GitHub；**手机号不公开**。
- 页面结构：
  - `index.html`：关于我 / 经历概览 / 协作方法 / 三个案例入口 / 联系入口。
  - `cases/teleop-docs.html`：遥操作产品文档架构调整。
  - `cases/crowdsourcing-ui.html`：遥操作数据管理众包平台的功能重构与体验设计。
  - `cases/data-product.html`：数采数据产品质量体系（竞品对标与验收口径）。
  - `assets/css/style.css`、`assets/js/main.js`：样式与交互。
- 设计风格：简约现代、浅色为主、支持明暗主题与移动端。

## 2. 今天做了什么（对话纪要）

### 目标演进

1. **准备工具**：安装并授权 GitHub CLI（`gh 2.106.0`），配置 git 使用 gh 凭据；全局安装 `serve` 用于本地预览。
2. **确定方案**：个人求职主页，简约现代风格；展示形式定为「首页概览 + 两个案例详情页」；公开尺度定为「脱敏后的流程 + 可交互演示」。
3. **建站与部署**：在 `d:/Myself` 建静态站，创建 `LY24038.github.io` 仓库并启用 GitHub Pages，三个页面均验证可访问。
4. **案例重构**：用户指出众包平台项目不仅是 UI，还增删了大量功能/窗口。案例 2 从「UI 改造」重写为高级产品经理视角的「功能重构与体验设计」，重点为删除观察者角色、监控与监管分离、订单 10 态/任务 5 态状态机、功能增删、原型先行与验收门禁；UI 统一只是落地手段。
5. **个性化**：读取用户简历 PDF，把首页身份改为刘岩，新增关于我、经历概览与技能工具链；公开联系入口只包含邮箱和 GitHub；案例 1 补入「相关反馈下降 75%」等指标。

### 关键决策

- 案例统一五段式：背景 → 我给 AI 的边界 → AI 执行痕迹 / 范围重构 → 验收 → 结果与沉淀。
- 核心叙事：**人定边界 → AI 执行 → 人验收纠偏 → 沉淀方法**，展示过程而不是只展示成品。
- 案例 2 的「数据管理」字样必须在标题、标签、导语中适度可见；但不能把项目讲成纯 UI。
- 不公开手机号、内部域名、部署路径、密钥、演示账号、内部 IP 或未定稿内容。
- Git 提交身份使用 GitHub noreply 邮箱，避免公开个人邮箱。

### 已完成

- 首页、三个案例页、样式和交互脚本已上线。
- 邮箱与 GitHub 已公开，手机号未出现在站点任何文件中。
- 第三个案例「数采数据产品质量体系」已完成脱敏公开：只使用公开来源分级与四阶段差距矩阵，不引用内部域名/IP/默认配置/人员姓名/未定稿参数。
- 本地预览、浏览器控制台、交互、线上页面访问均已验证。
- 本地 Git 已与远端同步，当前远端最新提交包含简历信息版内容。

## 3. 还没做 / 下一步

- **简历本身尚未修改**：用户明确说“后面再好好修改简历内容”，当前网站内容来自旧版秋招简历。
- 第三个案例已完成：数采数据产品质量体系（竞品对标 → 验收口径），见 `cases/data-product.html`；内容已脱敏，不引用内部域名/IP/默认配置/人员信息/未定稿参数。
- 仍可继续新增轻量案例或卡片：
  - 联想天禧智能体「AI 妙记」从 0 到 1（12 场访谈、PRD、高保真原型、上线）。
  - 文旅智能体 IP 与功能设计（国青杯一等奖）。
  - C 盘空间迁移助手（用 Cursor 独立开发，从问题定义到可分发桌面应用）。
- 可继续优化首页文案，让“产品经理”定位比“AI 协作方法”更突出（当前已加入关于我和经历模块）。
- 若需要，可补充真实项目截图/演示视频，但必须先确认授权与脱敏。

## 4. 新设备继续工作的标准流程

```bash
# 1. 克隆仓库
git clone https://github.com/LY24038/LY24038.github.io.git
cd LY24038.github.io

# 2. 让 AI 先读这两个文件
#    CONTEXT.md  README.md

# 3. 本地预览（3000 端口可能被其他项目占用，建议用 3100）
serve . -l 3100

# 4. 修改后提交推送
git add -A
git commit -m "你的修改说明"
git -c http.sslBackend=openssl push
```

若推送仍失败，用 GitHub API 逐个更新文件：

```bash
SHA=$(gh api "repos/LY24038/LY24038.github.io/contents/<path>?ref=main" --jq .sha)
B64=$(base64 -w0 "<path>")
gh api "repos/LY24038/LY24038.github.io/contents/<path>" -X PUT \
  -f message="你的修改说明" -f content="$B64" -f sha="$SHA" -f branch=main
```

之后执行 `git fetch origin && git reset --hard origin/main` 同步本地。

## 5. 常见坑

- `git push` 可能遇到 schannel TLS 握手失败、openssl unexpected EOF 或代理 502；优先试 `git -c http.sslBackend=openssl push`，不行再用 API。
- `git fetch` 失败时**不要执行 `reset --hard`**，否则本地会回退到旧提交。
- 本机 3000 端口常被其他预览占用，用 `serve . -l 3100`。
- Pages 构建通常需要 1–3 分钟，可用 `gh api repos/LY24038/LY24038.github.io/pages/builds/latest` 查看状态。

## 6. ima 使用建议

- 把整个文件夹加入 ima 知识库后，可以跨设备搜索到 `CONTEXT.md`、案例页和经历描述。
- ima 更适合做**知识检索和问答**，不是 Git 那样的**双向文件同步**；真正的文件同步仍以 GitHub 仓库为准。
- ima OpenAPI 凭证已配置到 `~/.config/ima/client_id` 与 `~/.config/ima/api_key`，API 鉴权已验证可用。
- 已把这份交接记录写成 ima 新笔记，note_id 为 `7534522216239186`；如需更新内容，优先在 GitHub 仓库的 `CONTEXT.md` 修改，再同步到 ima 笔记。
- 已把该笔记挂载到 ima 知识库 `WORK12` 的 `Codebuddy` 文件夹，并上传 `CONTEXT.md`、`README.md`、三个 HTML 案例/首页文件；CSS/JS 不在 ima 支持的类型内，未上传。
- 已创建每小时自动化任务，检查文件与提交变化并增量追加到 ima 笔记；GitHub 仓库仍是文件真同步源。
