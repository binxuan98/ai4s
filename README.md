# 智研社项目展示平台

一个现代化的学生社团项目展示平台，专为智研社（人工智能研究社团）设计，用于展示学生的AI实践项目、参赛作品和创新成果。

## 🌟 平台特色

- **现代化设计**：采用 Astro + Tailwind CSS 构建，界面简洁美观
- **响应式布局**：完美适配桌面端和移动端设备
- **项目展示**：支持项目卡片展示、详情页面、标签分类
- **搜索筛选**：提供强大的搜索、筛选和排序功能
- **在线提交**：支持在线提交项目信息，自动生成 Markdown 文件
- **静态部署**：基于静态网站生成，支持 GitHub Pages 等平台部署

## 🚀 技术栈

- **框架**：[Astro](https://astro.build/) - 现代化静态网站生成器
- **样式**：[Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- **内容管理**：Astro Content Collections - 基于 Markdown 的内容管理
- **图标**：Heroicons - 精美的 SVG 图标库
- **字体**：Inter - 现代化的无衬线字体

## 📁 项目结构

```
ai4s/
├── public/                 # 静态资源
│   ├── images/             # 图片资源
│   │   ├── placeholder.jpg # 占位图片
│   │   ├── voice-bot.svg   # 语音机器人项目封面
│   │   ├── medical-ai.svg  # 医学AI项目封面
│   │   └── drone-ai.svg    # 无人机项目封面
│   └── favicon.ico         # 网站图标
├── src/
│   ├── content/            # 内容文件
│   │   ├── config.ts       # 内容集合配置
│   │   └── projects/       # 项目数据
│   │       ├── voice-bot.md
│   │       ├── image-recognition.md
│   │       └── drone-navigation.md
│   ├── layouts/            # 布局组件
│   │   └── Layout.astro    # 主布局
│   ├── pages/              # 页面文件
│   │   ├── index.astro     # 首页
│   │   ├── submit.astro    # 项目提交页
│   │   └── projects/       # 项目相关页面
│   │       ├── index.astro # 项目列表页
│   │       └── [slug].astro # 项目详情页
│   └── styles/             # 样式文件
│       └── global.css      # 全局样式
├── astro.config.mjs        # Astro 配置
├── tailwind.config.mjs     # Tailwind 配置
├── package.json            # 项目依赖
└── README.md              # 项目说明
```

## 🛠️ 安装和运行

### 环境要求

- Node.js 18.0.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd ai4s

# 安装依赖
npm install
# 或
yarn install
```

### 开发环境

```bash
# 启动开发服务器
npm run dev
# 或
yarn dev
```

访问 `http://localhost:4321` 查看网站。

### 构建生产版本

```bash
# 构建静态文件
npm run build
# 或
yarn build

# 预览构建结果
npm run preview
# 或
yarn preview
```

## 📝 添加新项目

### 方法一：使用在线表单

1. 访问网站的「提交项目」页面
2. 填写项目信息表单
3. 复制生成的 Markdown 内容
4. 在 `src/content/projects/` 目录下创建新的 `.md` 文件
5. 提交 Pull Request

### 方法二：手动创建文件

在 `src/content/projects/` 目录下创建新的 Markdown 文件，格式如下：

```markdown
---
title: 项目名称
author: 作者姓名
group: 所属小组
tags: [标签1, 标签2, 标签3]
cover: /images/project-cover.jpg
link: https://github.com/username/project
date: 2024-01-01
description: 项目简介（100-200字）
featured: false
likes: 0
comments: []
---

## 项目背景

详细描述项目的背景和目标...

## 技术方案

描述使用的技术栈和实现方案...

## 主要功能

- 功能1
- 功能2
- 功能3

## 项目亮点

描述项目的创新点和特色...
```

### 字段说明

- `title`: 项目名称
- `author`: 作者姓名（多位作者用逗号分隔）
- `group`: 所属小组（技术实践组/竞赛开发组/创新实践组/学术研究组）
- `tags`: 项目标签数组
- `cover`: 项目封面图片路径
- `link`: 项目链接（GitHub、演示视频等）
- `date`: 项目完成日期
- `description`: 项目简介
- `featured`: 是否为精选项目
- `likes`: 点赞数
- `comments`: 评论数组

## 🎨 自定义样式

项目使用 Tailwind CSS 进行样式管理，主要配置文件：

- `tailwind.config.mjs`: Tailwind 配置，包含自定义颜色、字体等
- `src/styles/global.css`: 全局样式，包含组件样式和工具类

### 主题颜色

```javascript
// tailwind.config.mjs
colors: {
  primary: {
    50: '#eff6ff',
    // ... 更多色阶
    900: '#1e3a8a',
  },
  secondary: {
    50: '#f0f9ff',
    // ... 更多色阶
    900: '#0c4a6e',
  }
}
```

## 🚀 部署指南

### GitHub Pages 部署

1. **配置 GitHub Actions**

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Upload Pages artifact
      uses: actions/upload-pages-artifact@v2
      with:
        path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    permissions:
      pages: write
      id-token: write
      
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
      
    steps:
    - name: Deploy to GitHub Pages
      id: deployment
      uses: actions/deploy-pages@v2
```

2. **配置 GitHub Pages**

- 进入仓库的 Settings > Pages
- Source 选择 "GitHub Actions"
- 推送代码到 main 分支即可自动部署

### Vercel 部署

1. 连接 GitHub 仓库到 Vercel
2. 构建命令：`npm run build`
3. 输出目录：`dist`
4. 自动部署

### Netlify 部署

1. 连接 GitHub 仓库到 Netlify
2. 构建命令：`npm run build`
3. 发布目录：`dist`
4. 自动部署

## 🔧 配置说明

### Astro 配置

```javascript
// astro.config.mjs
export default defineConfig({
  site: 'https://your-domain.com',
  base: '/your-repo-name', // GitHub Pages 需要
  integrations: [
    tailwind(),
    mdx()
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed'
    }
  }
});
```

### 环境变量

创建 `.env` 文件（可选）：

```env
PUBLIC_SITE_URL=https://your-domain.com
PUBLIC_SITE_TITLE=智研社项目展示平台
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码规范

- 使用 Prettier 格式化代码
- 遵循 Astro 和 Tailwind CSS 最佳实践
- 确保响应式设计兼容性
- 添加适当的注释和文档

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙋‍♂️ 支持

如果你在使用过程中遇到问题，可以通过以下方式获取帮助：

- 提交 [Issue](https://github.com/your-username/ai4s/issues)
- 联系智研社管理员
- 发送邮件至：zhiyanclub@example.com

## 🎯 未来规划

- [ ] 添加用户认证系统
- [ ] 实现实时评论功能
- [ ] 集成 AI 问答机器人
- [ ] 添加项目证书生成功能
- [ ] 支持多语言界面
- [ ] 添加数据统计和分析
- [ ] 实现项目评分系统
- [ ] 集成社交媒体分享

## 📊 项目统计

- 🎨 界面组件：10+
- 📱 响应式页面：5+
- 🔧 配置文件：4+
- 📝 示例项目：3+
- 🎯 功能模块：8+

---

**智研社项目展示平台** - 让每个创新项目都能被看见 ✨

由智研社团队用 ❤️ 制作