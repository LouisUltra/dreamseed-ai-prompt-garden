<!--
╔══════════════════════════════════════════════════════════════════════╗
║  DreamSeed 种梦计划 — AI创造者大赛  官方 README 模板                ║
║                                                                      ║
║  使用说明：                                                          ║
║  1. 将本模板放在参赛仓库根目录 README.md 的顶部                       ║
║  2. 头图使用 DreamField 官方公开活动图片地址                         ║
║  3. 请保留 DREAMFIELD_README_HEADER_START / END 标识                 ║
║  4. 分割线以下供创作者自由编写项目内容                               ║
╚══════════════════════════════════════════════════════════════════════╝
-->

<!-- DREAMFIELD_README_HEADER_START -->

<p align="center">
  <a href="https://www.dreamfield.top">
    <img src="https://www.dreamfield.top/dream-field/contest-readme/assets/dreamseed-readme-banner.png" alt="DreamSeed 种梦计划参赛作品" width="100%" />
  </a>
</p>

<!-- DREAMFIELD_README_HEADER_END -->

# DreamSeed AI Prompt Garden

活动名称：DreamSeed 种梦计划 — AI创造者大赛  
活动链接：https://www.dreamfield.top  
参赛声明：本仓库作为 DreamSeed 种梦计划参赛作品提交，并将持续保留 README 顶部的 DreamField 官方模板与活动信息。  
活动标识：`DREAMFIELD_README_HEADER_START` / `DREAMFIELD_README_HEADER_END`

## 项目简介

DreamSeed AI Prompt Garden 是一个离线可用的 AI 创作提示词小工具。它帮助创作者快速组合角色、目标、语气、输出格式和约束条件，生成可直接复制到大模型或 Agent 工作流中的高质量提示词。

这个项目适合用于：

- 快速构思 AI 产品、Agent、工作流和内容创作原型
- 为不同场景生成结构化 Prompt
- 记录和复用常见 AI 创作任务模板

## 快速开始

直接打开 `index.html` 即可使用，无需安装依赖。

也可以用任意静态服务器运行：

```bash
python3 -m http.server 5173
```

然后访问 `http://localhost:5173`。

## 功能

- 内置多种 AI 创作场景
- 根据目标、受众、语气和输出形式生成 Prompt
- 支持一键复制生成结果
- 纯前端实现，数据不离开本地浏览器

## 目录结构

```text
.
├── index.html
├── src
│   ├── app.js
│   └── styles.css
└── README.md
```

## License

MIT
