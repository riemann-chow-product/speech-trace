# Speech Trace

A personal site for Zhou Peng (Laozhou), creator of the "Laozhou on Architecture" column and a council member of the Tencent Cloud Architect Shenzhen Alliance. It archives his 2026 talks in Shenzhen, from Apache Pulsar's storage-compute separation to AI Native architecture.

**Live site:** https://speech-trace.riemann-chow.cn

## Features

- Bilingual UI (Chinese / English) with the choice saved in `localStorage`
- Talk archive in reverse chronological order, with theme filters and poster lightbox
- Full-width auto-playing 3D carousel of 11 on-site photos (arrows, dots, hover pause)
- Quote wall on every talk card: expandable quotes with a wall / index view and one-click copyable citations
- Idea library (`quotes.html`): 23 bilingual quotes searchable and filterable by topic or talk
- Business contact section with WeChat QR code, email, and portfolio link
- Responsive layout for desktop and mobile
- Pure static HTML/CSS/JS — no build step or runtime dependencies

## Quick start

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## Project structure

```
.
├── index.html              # Markup and content for all sections
├── quotes.html             # Idea library page (search, filters, citation copy)
├── styles.css              # Design tokens, layout, responsive rules
├── script.js               # i18n, carousel, filters, nav, lightbox
├── data/
│   └── quotes.js           # 23 bilingual quotes + topics + talk references
├── quotes-ui.js            # Shared quote wall / idea library renderer
├── quotes-page.js          # Idea library page bootstrap and i18n
├── assets/
│   ├── talks/              # Five talk posters
│   ├── gallery/            # Eleven on-site photos
│   └── wechat-qr.jpg       # WeChat QR for business contact
├── CNAME                   # Custom domain for GitHub Pages
└── LICENSE
```

## Editing content

- **Talks:** edit the `.talk-card` articles in `index.html`. Each card carries `data-category` for filtering (`cloud`, `agent`, `community`).
- **Translations:** all English strings live in the `I18N` map in `script.js`. The toggle walks Chinese text nodes and swaps them at runtime.
- **Quotes:** edit `data/quotes.js`. Each entry has `id`, `talkId`, `date`, `zh`, `en`, `topic`, `topicEn`, `context`, `contextEn`. The quote wall on each talk card and the idea library both render from this file automatically.
- **Photos:** replace files in `assets/gallery/` (keep `gallery-01.jpg` … `gallery-11.jpg`) or update `<img src>` in the carousel.

## Deployment

The site is published with GitHub Pages from the `main` branch, root directory. The `CNAME` file maps `speech-trace.riemann-chow.cn` to the repository; GitHub issues and renews the HTTPS certificate automatically.

---

# 中文说明

**Speech Trace** 是周鹏（「老周聊架构」主理人、腾讯云架构师深圳同盟理事）的个人演讲档案站，记录他 2026 年在深圳参与的五场技术分享，主题从 Apache Pulsar 的存储计算分离一直延伸到 AI Native 架构。

**线上地址：** https://speech-trace.riemann-chow.cn

## 功能

- 中英文切换，选择保存在浏览器本地
- 演讲档案按时间倒序排列，支持主题筛选与海报大图预览
- 11 张现场照片的全宽 3D 自动轮播，支持箭头、圆点、悬停暂停
- 每场演讲卡片底部的金句墙：可展开，支持金句墙 / 观点索引双视图与一键复制引用
- 全局观点库（`quotes.html`）：23 条中英双语金句，支持搜索与按主题、演讲筛选
- 商务合作板块：微信二维码、联系邮箱与作品集链接
- 桌面与移动端自适应
- 纯静态站点，无需构建，无运行时依赖

## 本地运行

直接用浏览器打开 `index.html`，或在项目目录启动本地服务：

```bash
python3 -m http.server 4173
```

然后访问 http://localhost:4173。

## 目录结构

```
.
├── index.html              # 页面结构与全部内容
├── quotes.html             # 观点库页面（搜索、筛选、引用复制）
├── styles.css              # 设计变量、布局与响应式样式
├── script.js               # 多语言、轮播、筛选、导航、图片弹窗
├── data/
│   └── quotes.js           # 23 条双语金句 + 主题 + 演讲索引
├── quotes-ui.js            # 金句墙 / 观点库共享渲染逻辑
├── quotes-page.js          # 观点库页面初始化与多语言
├── assets/
│   ├── talks/              # 五场演讲海报
│   ├── gallery/            # 十一张现场照片
│   └── wechat-qr.jpg       # 商务合作微信二维码
├── CNAME                   # GitHub Pages 自定义域名
└── LICENSE
```

## 修改内容

- **演讲记录：** 编辑 `index.html` 中的 `.talk-card` 文章块，通过 `data-category` 控制筛选分类（`cloud`、`agent`、`community`）。
- **翻译文案：** 所有英文文案集中在 `script.js` 的 `I18N` 字典中，切换语言时会替换页面上的中文文本节点。
- **金句：** 编辑 `data/quotes.js`。每条包含 `id`、`talkId`、`date`、`zh`、`en`、`topic`、`topicEn`、`context`、`contextEn`。首页金句墙与全局观点库都会自动从此文件读取渲染。
- **照片：** 替换 `assets/gallery/` 中的文件（保持 `gallery-01.jpg` … `gallery-11.jpg` 命名），或修改轮播中的 `<img src>`。

## 部署

站点通过 GitHub Pages 从 `main` 分支根目录发布。`CNAME` 文件将 `speech-trace.riemann-chow.cn` 指向该仓库，HTTPS 证书由 GitHub 自动签发和续期。
