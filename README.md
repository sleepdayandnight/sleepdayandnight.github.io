# May's world

个人博客：<https://sleepdayandnight.github.io/>。Hexo + [Argon](https://github.com/solstice23/hexo-theme-argon)（WordPress 版 Argon 的官方 Hexo 移植），推送到 `main` 由 GitHub Actions 自动构建并部署到 Pages。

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
├── _config.yml              # Hexo 站点配置（标题、永久链接、生成器）
├── package.json             # 依赖与 hexo 版本
├── source/
│   ├── _posts/              # 文章（Markdown）
│   ├── projects/            # 「项目」页（/projects/）
│   └── images/              # banner.jpg（主页大图）、avatar.jpg（头像）
├── themes/argon/            # Argon 主题（仓库内自带，含少量本地改动，见下）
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

分类与标签会自动生成 `/categories/`、`/tags/` 页面，文章卡片上的分类/标签也是自动读 front-matter 的。

## 主题的本地改动

`themes/argon` 是原样放进仓库的，只改了三处，更新主题时记得同步：

1. **`layout/_partial/intro-card.ejs`**（新增）+ `layout/index.ejs`：首页置顶的「研究简介」卡片，只在第一页显示。
2. **`_config.yml`**：主题色 `#158cb6`（取自 banner 照片的湖水）、banner 与侧栏配置、顶栏与侧栏菜单新增「项目」、`custom_html_head` 里给 banner 图加的暗色渐变。
3. **`scripts/functions.js`**：`getexcerpt` 先解码 HTML 实体再截断，避免摘要里出现 `&#x2F;` 这种半截实体。

## 相关项目

- **队友请就位**（网安新生破冰活动）：<https://sleepdayandnight.github.io/team-ready/>，代码在 [sleepdayandnight/team-ready](https://github.com/sleepdayandnight/team-ready)。
