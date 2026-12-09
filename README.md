# xukun · 技术学习主页

一个用原生 HTML / CSS / JavaScript 手写的个人主页，主题是「技术学习主页」，用来记录我正在学的技术、做过的项目和每天的学习进度。项目使用 Git 做版本管理，并通过 GitHub Pages 发布到公网。

## 在线访问

- 站点地址：https://xukune.github.io/
- 代码仓库：https://github.com/xukune/xukune.github.io

## 技术栈

- HTML5 语义化结构
- 原生 CSS（自定义属性、Grid / Flexbox、响应式断点、滚动动画）
- 原生 JavaScript（IntersectionObserver 滚动入场、打字机效果、导航高亮、返回顶部）
- Git 版本管理 + GitHub Pages 静态托管

## 目录结构

```
.
├── index.html            # 单页结构
├── assets/
│   ├── css/style.css     # 全部样式
│   └── js/main.js        # 交互脚本
└── README.md
```

## 本地运行

纯静态页面，直接双击 `index.html` 即可，或起一个本地服务：

```bash
npx serve .
```

## 版本记录

| 提交 | 内容 |
| --- | --- |
| `530fe48` | 初始化仓库，搭建网页基础结构与内容骨架 |
| `55e8e28` | 重构为深色科技风视觉，完成响应式布局与终端卡片 |
| `abd92f1` | 新增打字机、滚动入场、导航高亮与复制邮箱交互 |
| `c801d60` | 修复窄屏下终端卡片顶宽导致的横向溢出，精简项目标签 |
| `cfa24ff` | 收紧区块留白，并补充桌面端与移动端效果截图 |
| `fcbe64d` | 补充在线访问地址与远程仓库信息 |
| `bc49a0b` | 替换为真实署名与联系方式（xukun / xukunji62@gmail.com） |

## 页面效果

`screenshots/` 目录下是线上站点的真实截图：

- `desktop-hero.png` — 桌面端首屏
- `desktop-full.png` — 桌面端整页
- `mobile-hero.png` — 手机端首屏
- `mobile-full.png` — 手机端整页

## 部署说明

仓库名为 `xukune.github.io`，属于 GitHub 的「用户站点」类型，Pages 直接从 `main` 分支根目录发布，
因此访问地址不需要子路径：https://xukune.github.io/