# May's world

个人博客：<https://sleepdayandnight.github.io/>。Hexo + 自建的科研风主题（`themes/research/`），推送到 `main` 由 GitHub Actions 自动构建并部署到 Pages。

## 我做什么

以前的方向：CTF 逆向（Reverse）和电子数据取证。逆向主要靠 IDA、汇编和伪代码；取证主要是计算机/手机取证、流量分析这些。

接下来考虑——AI 安全（AI Security）/ 可信 AI（Trustworthy AI）下的「大模型与智能体安全」：AI 安全评测、红队测试、隐私攻击与防御、安全智能体。核心是用安全攻防的方法论去审计和加固 AI 系统。

- **大方向**：AI 安全 / 可信 AI
- **想进一步了解的子方向**：大模型安全与隐私、智能体安全（Agent Security）、隐私攻击测量、AI 生成内容检测与溯源
- **其他感兴趣方向**：多模态大模型
- **关键词**：越狱防御、成员推理攻击、多模态安全基准、自主安全智能体、Guardrail、AI 取证

## 目录

```
.
├── _config.yml              # Hexo 站点配置（标题、永久链接、生成器、首页简介 profile）
├── package.json             # 依赖与 hexo 版本
├── source/
│   ├── _posts/              # 文章（Markdown）
│   ├── projects/            # 「项目」页（/projects/）
│   └── images/              # 文章图片（banner.jpg / avatar.jpg 是旧主题留下的）
├── themes/research/         # 当前使用的科研风主题
├── themes/argon/            # 旧主题（未启用，保留备用）
├── .github/workflows/deploy.yml   # 构建 + 部署到 GitHub Pages
└── public/                  # 生成结果，Git 忽略
```

## 本地预览

```bash
npm ci
npx hexo server      # http://localhost:4000
npx hexo generate    # 输出到 public/
```

## 写文章

```bash
npx hexo new post "文章标题"
```

或者直接在 `source/_posts/` 新建 `slug.md`：

```yaml
---
title: 文章标题
date: 2026-11-06 21:00:00
categories:
  - 电子数据取证
tags:
  - 取证
  - 红队
---

正文……（可以插 `<!-- more -->` 控制首页摘要）
```

分类与标签会自动生成 `/categories/`、`/tags/` 页面，文章页的分类/标签也是自动读 front-matter 的。

## 主题

当前启用的是自建的 `themes/research/`：白底、无横幅和头像、单栏窄阅读宽度、衬线标题。旧的 Argon 主题保留在 `themes/argon/`，未启用。

几个常改的地方：

- 首页的「简介 / 研究方向 / 项目」在 `_config.yml` 的 `profile` 里；
- 导航菜单在 `themes/research/_config.yml` 的 `menu` 里；
- 站点标题、副标题、GitHub 链接在 `_config.yml` 顶部；
- 分类 / 标签总览页由 `scripts/taxonomy.js` 生成；
- 数学公式由主题配置里的 `mathjax: true` 控制，默认开启。

## 相关项目

- **队友请就位**（网安新生破冰活动）：<https://sleepdayandnight.github.io/team-ready/>，代码在 [sleepdayandnight/team-ready](https://github.com/sleepdayandnight/team-ready)。
