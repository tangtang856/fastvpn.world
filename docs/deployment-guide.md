# GitHub 与 Cloudflare Pages 正式部署指南

## 1. 本地目录与零框架说明

- 本站核心输出为**纯静态 HTML + 原生 CSS + 轻量级原生 JS**，全部站内链接及资源均采用严格相对路径。
- 本地无需启动服务器即可直接双击 `index.html`（`file://` 协议）完成全部页面跳转、对比工具与站内搜索。
- 生产构建命令会将全部静态资产输出至 `dist/` 目录，供 Cloudflare Pages 自动部署。

## 2. 本地校验与构建命令

```bash
npm install
npm run qa
npm run build
```

- `npm run qa` 会依次执行内容一致性校验（`validate-content.ts`）、全站内链检查（`check-links.ts`）以及技术 SEO 审计（`audit-seo.ts`）。
- `npm run build` 会将干净的生产静态文件构建至 `dist/` 目录。

## 3. GitHub 仓库配置

- 远程仓库：`https://github.com/tangtang856/fastvpn.world`
- 主分支：`main`

## 4. Cloudflare Pages 部署设置（需人工登录 Cloudflare 控制台）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库 `tangtang856/fastvpn.world`，生产分支选择 `main`。
3. 填写构建配置：
   - **Framework preset:** `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. 部署完成后，在 **Custom domains** 绑定正式域名 `fastvpn.world`（建议配置 `www.fastvpn.world` 301 重定向至主域名 `fastvpn.world`）。
5. 确认开启 **Always Use HTTPS** 与免费 SSL/TLS（Full / Full Strict）。
6. 首次部署上线后，按 [Bing Webmaster Tools 配置指南](./bing-webmaster-setup.md) 验证域名并提交 `https://fastvpn.world/sitemap-index.xml`。
