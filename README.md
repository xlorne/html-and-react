# 静态网页嵌入 React

一个将 React 组件嵌入现有静态页面的最小示例。本项目通过构建 React 组件，将产物挂载到纯 HTML 页面上的指定节点中，适用于老系统逐步引入或增强交互的场景。

## 目录结构

- `src/`：React 组件与入口代码。
- `htmls/index.html`：静态页面模板，预留 `<div id="demo1"></div>`、`<div id="demo2"></div>` 等挂载点，并手动引入构建产物。
- `public/`：静态资源（如 favicon）。
- `dist/`：`pnpm run build` 生成的打包结果。
- `scripts/docker-compose.yaml`：使用 Nginx 容器托管静态站点的示例配置。

## 环境准备

1. 安装 [pnpm](https://pnpm.io/)（项目依赖 pnpm workspace 特性）。
2. 进入项目根目录：
   ```bash
   cd html-and-react
   ```
3. 安装依赖：
   ```bash
   pnpm install
   ```

## 开发调试

- 启动开发服务器（带 HMR）：
  ```bash
  pnpm run dev
  ```
  默认访问 `http://localhost:3000`，开发环境直接使用 React SPA。

## 构建产物与静态页面集成

1. 构建生产版本：
   ```bash
   pnpm run build
   ```
   `dist/` 目录会生成带哈希的 JS/CSS 资源。

2. 根据最新构建结果，更新 `htmls/index.html` 中的 `<script>` 与 `<link>` 引用，确保指向正确的版本号或哈希文件。该 HTML 文件包含真实线上页面需要的结构与文案，同时预留 `id="demo1"`、`id="demo2"` 等容器给 React 组件渲染。

3. 将 `dist/` 与 `htmls/index.html` 部署到服务器（可按需拷贝或挂载到 Nginx）。

## Nginx 部署示例

`scripts/docker-compose.yaml` 提供了一个基础示例，使用 `nginx:alpine` 容器托管静态站点：

```bash
docker-compose up -d
```

- `../dist` 映射为容器内的 `/usr/share/nginx/html/react/`，用于存放打包后的 React 资源。
- `../htmls` 映射为 `/usr/share/nginx/html/`，用于提供最终的静态页面。
- 默认容器对外暴露端口 `8080`。

部署完成后，访问 `http://localhost:8080/index.html` 可看到静态页面与嵌入的 React 组件。

## 自定义扩展

- 在 `src/components/` 中新增 React 组件，并在 `src/index.tsx` 的 `componentMap` 中注册，即可扩展更多挂载点。
- 如需按需加载 UI 库（例如 antd），可在构建完成后查看 `dist/static/js/` 目录，确保在 HTML 中引入对应的 chunk。
- 若希望自动注入资源链接，可以改用 Rsbuild 的 HTML 模板功能，由构建工具生成最终 HTML 文件。

欢迎根据实际业务需求调整目录结构与部署方式。若集成过程中遇到问题，可提交 issue 或直接反馈。