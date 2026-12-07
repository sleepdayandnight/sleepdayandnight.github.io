# May's world

个人站点：<https://sleepdayandnight.github.io/>。主页是研究简介，全部文章在 `/archives/`。

## 我做什么

AI 安全（AI Security）/ 可信 AI（Trustworthy AI）下面的「大模型与智能体安全」：AI 安全评测、红队测试、隐私攻击与防御、安全智能体。说白了，就是用安全攻防的方法论去审计和加固 AI 系统。

- **大方向**：AI 安全 / 可信 AI
- **子方向**：大模型安全与隐私、智能体安全（Agent Security）、AI 红队与安全评测（AI Red Teaming / Safety Evaluation）、隐私攻击测量、AI 生成内容检测与溯源
- **关键词**：越狱防御、成员推理攻击、多模态安全基准、自主安全智能体、Guardrail、AI 取证

## 站点结构

本仓库是 **Hexo + Frame 主题生成后的静态页面**，由 GitHub Pages 从 `main` 分支根目录直接发布。

```
.
├── index.html      # 主页：研究简介
├── archives/       # 文章归档
├── 2025/ 2026/     # 文章页，按 YYYY/MM/DD/slug/ 组织
├── tags/           # 标签页
├── css/ fonts/ js/ icon/ image/
└── README.md
```

> ⚠️ 仓库里没有 `_config.yml` / `source/`，Hexo 工程不在本仓库。改内容有两条路：直接改生成后的 HTML（改完即可推送），或者在本地 Hexo 工程里改源文件、`hexo generate` 后覆盖过来。改 HTML 时注意 `css/style.css` 里现有的类名（`.post-content`、`.post-list`、`.profile` 等），别另起一套样式。

## 文章

| 日期 | 标题 | 链接 |
|---|---|---|
| 2026-11-06 | 盗卡链路推演：从讲座现场到盗刷（红队视角） | [/2026/11/06/card-theft-chain-red-team/](https://sleepdayandnight.github.io/2026/11/06/card-theft-chain-red-team/) |
| 2026-11-06 | 团体案三层结构推演 | [/2026/11/06/group-case-three-layers/](https://sleepdayandnight.github.io/2026/11/06/group-case-three-layers/) |
| 2026-10-22 | 服务器取证笔记：RAID、网站重构与 Web 服务配置 | [/2026/10/22/server-forensics-raid-and-site-rebuild/](https://sleepdayandnight.github.io/2026/10/22/server-forensics-raid-and-site-rebuild/) |
| 2026-01-20 | BUUCTF-Reverse方向复现 | [/2026/01/20/BUUCTF-Reverse方向复现/](https://sleepdayandnight.github.io/2026/01/20/BUUCTF-Reverse%E6%96%B9%E5%90%91%E5%A4%8D%E7%8E%B0/) |
| 2025-11-04 | web-writeup | [/2025/11/04/web-writeup/](https://sleepdayandnight.github.io/2025/11/04/web-writeup/) |
| 2025-11-02 | reverse方向任务 | [/2025/11/02/reverse方向任务/](https://sleepdayandnight.github.io/2025/11/02/reverse%E6%96%B9%E5%90%91%E4%BB%BB%E5%8A%A1/) |
| 2025-10-27 | web方向任务 | [/2025/10/27/web方向任务/](https://sleepdayandnight.github.io/2025/10/27/web%E6%96%B9%E5%90%91%E4%BB%BB%E5%8A%A1/) |
| 2025-10-26 | 基础任务 | [/2025/10/26/基础任务/](https://sleepdayandnight.github.io/2025/10/26/%E5%9F%BA%E7%A1%80%E4%BB%BB%E5%8A%A1/) |
| 2025-10-13 | "hello world！" —— 我的第一篇博客 | [/2025/10/13/firstblog/](https://sleepdayandnight.github.io/2025/10/13/firstblog/) |

## 项目

- **队友请就位** —— 网安新生破冰活动的大屏主持端 + 手机参与端，独立项目站点：<https://sleepdayandnight.github.io/team-ready/>，代码在 [sleepdayandnight/team-ready](https://github.com/sleepdayandnight/team-ready)。

## 发布

推送到 `main` 即生效（Pages 源：分支 `main`、目录 `/`，没有构建步骤）。新增文章要同时改两处：`YYYY/MM/DD/<slug>/index.html` 和 `archives/index.html`，并把上一篇的 `Prev` / 下一篇的 `Next` 接上。
